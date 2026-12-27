type StoreListener = () => void;
export function createLocalStorageStore<T>(
  key: string,
  initialSnapshot: T,
  parseSnapshot: (value: unknown) => T,
  options: { persistParsedSnapshot?: boolean } = {}
) {
  const listeners = new Set<StoreListener>();
  let snapshot = initialSnapshot;
  let loaded = false;

  const readSnapshot = () => {
    const storedValue = window.localStorage.getItem(key);
    if (storedValue === null) return initialSnapshot;

    const parsedSnapshot = parseSnapshot(JSON.parse(storedValue));
    const serializedSnapshot = JSON.stringify(parsedSnapshot);

    if (
      options.persistParsedSnapshot &&
      serializedSnapshot !== storedValue
    ) {
      try {
        window.localStorage.setItem(key, serializedSnapshot);
      } catch (error) {
        console.error(`No se pudo actualizar el almacenamiento "${key}".`, error);
      }
    }

    return parsedSnapshot;
  };

  const loadSnapshot = () => {
    if (typeof window === "undefined") return initialSnapshot;
    if (loaded) return snapshot;

    loaded = true;
    try {
      snapshot = readSnapshot();
    } catch (error) {
      console.error(`No se pudo recuperar el almacenamiento "${key}".`, error);
      snapshot = initialSnapshot;
    }

    return snapshot;
  };

  const notify = () => {
    listeners.forEach((listener) => listener());
  };

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return;

    loaded = true;
    try {
      snapshot = readSnapshot();
    } catch (error) {
      console.error(`No se pudo sincronizar el almacenamiento "${key}".`, error);
      snapshot = initialSnapshot;
    }

    notify();
  };

  return {
    getSnapshot: loadSnapshot,
    getServerSnapshot: () => initialSnapshot,
    subscribe(listener: StoreListener) {
      listeners.add(listener);
      if (listeners.size === 1) {
        window.addEventListener("storage", handleStorage);
      }

      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          window.removeEventListener("storage", handleStorage);
        }
      };
    },
    update(updater: (current: T) => T) {
      const current = loadSnapshot();
      snapshot = updater(current);
      loaded = true;

      try {
        window.localStorage.setItem(key, JSON.stringify(snapshot));
      } catch (error) {
        console.error(`No se pudo guardar el almacenamiento "${key}".`, error);
      }

      notify();
    },
  };
}
