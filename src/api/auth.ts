import { isAxiosError } from 'axios'
import { api } from './http'
import { tokenStore } from './tokenStore'
import type { LoginResponse, UserDto } from './types'

export async function login(email: string, password: string): Promise<UserDto> {
  const res = await api.post<LoginResponse>('/auth/login', { email, password })
  tokenStore.set(res.data.accessToken)
  return res.data.user
}

export async function logout(): Promise<void> {
  try {
    await api.post('/auth/logout')
  } finally {
    tokenStore.set(null)
  }
}

export async function fetchMe(): Promise<UserDto | null> {
  try {
    const res = await api.get<UserDto>('/me')
    return res.data
  } catch (e) {
    if (isAxiosError(e) && e.response?.status === 401) return null
    throw e
  }
}
