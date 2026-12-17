type Listener<T> = (payload: T) => void;

function createEvent<T>() {
  const listeners = new Set<Listener<T>>();
  return {
    emit: (payload: T) => listeners.forEach((l) => l(payload)),
    subscribe: (l: Listener<T>) => {
      listeners.add(l);
      return () => void listeners.delete(l);
    },
  };
}

export const notify = createEvent<string>();
export const sessionExpired = createEvent<void>();
