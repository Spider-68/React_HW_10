import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { notify, sessionExpired } from "./events";
import { tokenStore } from "./tokenStore";
import type { LoginResponse } from "./types";

export const api = axios.create({
  baseURL: "/api",
  timeout: 5000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshing: Promise<string> | null = null;

function refreshAccessToken(): Promise<string> {
  if (!refreshing) {
    refreshing = axios
      .post<Pick<LoginResponse, "accessToken">>("/api/auth/refresh")
      .then((res) => {
        tokenStore.set(res.data.accessToken);
        return res.data.accessToken;
      })
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetryConfig | undefined;
    const status = error.response?.status;

    if (
      status === 401 &&
      config &&
      !config._retry &&
      !config.url?.includes("/auth/")
    ) {
      config._retry = true;

      let token: string;
      try {
        token = await refreshAccessToken();
      } catch {
        tokenStore.set(null);
        sessionExpired.emit();
        return Promise.reject(error);
      }

      config.headers.Authorization = `Bearer ${token}`;
      return api(config);
    }

    if (status === 403) {
      notify.emit("Недостатньо прав для цієї дії");
    } else if (status !== undefined && status >= 500) {
      notify.emit("Помилка сервера. Спробуйте пізніше");
    } else if (error.code === AxiosError.ECONNABORTED) {
      notify.emit("Сервер не відповідає");
    }

    return Promise.reject(error);
  },
);
