import { createContext, useCallback, useEffect, useState } from 'react';

type Request = { mode: 'search'; query?: string } | { mode: 'ai' };

declare global {
  interface Window {
    Kapa?: { open: (request: Request) => void };
  }
}

export const KapaContext = createContext<(request: Request) => void>(() => {});

/** Wait for the async widget only when requested. The latest request wins. */
export function useKapaLauncher() {
  const [pending, setPending] = useState<Request | null>(null);
  const [failed, setFailed] = useState(false);

  const open = useCallback((request: Request) => {
    setFailed(false);
    if (typeof window.Kapa?.open === 'function') {
      setPending(null);
      window.Kapa.open(request);
    } else {
      setPending(request);
    }
  }, []);

  useEffect(() => {
    if (!pending) return;
    const interval = window.setInterval(() => {
      if (typeof window.Kapa?.open === 'function') open(pending);
    }, 100);
    const timeout = window.setTimeout(() => {
      setPending(null);
      setFailed(true);
    }, 5000);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [pending, open]);

  function dismiss(): void {
    setPending(null);
    setFailed(false);
  }

  return { open, pending, failed, dismiss };
}
