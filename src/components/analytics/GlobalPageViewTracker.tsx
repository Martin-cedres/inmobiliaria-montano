'use client';

import { useEffect, useRef, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackPageView } from '@/utils/telemetry';

function GlobalPageViewTrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;
    if (typeof navigator !== 'undefined' && navigator.webdriver) return;

    // Ignorar rutas administrativas, autenticación, APIs o fichas de propiedad (trackeadas por PropertyTracker)
    if (
      pathname.startsWith('/admin') ||
      pathname.startsWith('/login') ||
      pathname.startsWith('/api') ||
      pathname.startsWith('/_next') ||
      pathname.startsWith('/propiedad/')
    ) {
      return;
    }

    const currentUrl = searchParams?.toString() ? `${pathname}?${searchParams.toString()}` : pathname;

    // Evitar disparos duplicados en el mismo render o hidratación
    if (lastTrackedRef.current === currentUrl) return;
    lastTrackedRef.current = currentUrl;

    try {
      const storageKey = `im_pv_${pathname}`;
      if (sessionStorage.getItem(storageKey)) return;
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // Silencioso si sessionStorage no está disponible
    }

    // Enviar evento de telemetría de forma diferida tras el render crítico
    const defer = typeof window !== 'undefined' && 'requestIdleCallback' in window
      ? (window as any).requestIdleCallback
      : (cb: () => void) => setTimeout(cb, 2500);

    defer(() => {
      trackPageView(pathname);
    });
  }, [pathname, searchParams]);

  return null;
}

export function GlobalPageViewTracker() {
  return (
    <Suspense fallback={null}>
      <GlobalPageViewTrackerInner />
    </Suspense>
  );
}
