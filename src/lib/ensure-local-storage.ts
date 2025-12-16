const createMemoryStorage = (): Storage => {
  const store = new Map<string, string>();

  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      const keys = Array.from(store.keys());
      return keys[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  } as Storage;
};

const ensureGlobalLocalStorage = () => {
  if (typeof window !== "undefined") {
    return;
  }

  const globalTarget = globalThis as typeof globalThis & {
    localStorage?: Storage;
  };

  if (
    globalTarget.localStorage &&
    typeof globalTarget.localStorage.getItem === "function"
  ) {
    return;
  }

  globalTarget.localStorage = createMemoryStorage();
};

ensureGlobalLocalStorage();
