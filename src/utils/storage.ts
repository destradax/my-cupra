type Listener = () => void;
const data = new Map<string, string>();
const listeners = new Map<string, Set<Listener>>();

export const storage = {
  get<T>(key: string, defaultValue: T): T {
    const raw = data.get(key);
    return raw ? JSON.parse(raw) : defaultValue;
  },

  set<T>(key: string, value: T): void {
    data.set(key, JSON.stringify(value));
    listeners.get(key)?.forEach((fn) => fn());
  },

  subscribe(key: string, listener: Listener): () => void {
    if (!listeners.has(key)) listeners.set(key, new Set());
    listeners.get(key)!.add(listener);
    return () => listeners.get(key)?.delete(listener);
  },

  clear(): void {
    data.clear();
    listeners.clear();
  },
};
