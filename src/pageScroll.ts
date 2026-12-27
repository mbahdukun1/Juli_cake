import { useEffect, useLayoutEffect, useState } from 'react';
import { Platform } from 'react-native';

export const IS_WEB = Platform.OS === 'web' && typeof document !== 'undefined';

const PAGE_SCROLL_CSS = `
html.page-scroll { height: auto; overflow-x: hidden; overflow-y: auto; scrollbar-width: none; background: #FAF5EF; -webkit-text-size-adjust: 100%; }
html.page-scroll::-webkit-scrollbar { display: none; }
html.page-scroll body { height: auto; min-height: 100%; overflow: visible; margin: 0; }
html.page-scroll #root { height: auto; min-height: 100vh; }
html.page-scroll.page-locked { overflow: hidden; }
`;

export function usePageScroll() {
  useLayoutEffect(() => {
    if (!IS_WEB) return;
    const style = document.createElement('style');
    style.textContent = PAGE_SCROLL_CSS;
    document.head.appendChild(style);
    document.documentElement.classList.add('page-scroll');
    return () => {
      document.documentElement.classList.remove('page-scroll');
      style.remove();
    };
  }, []);
}

export function usePageLock(locked: boolean) {
  useEffect(() => {
    if (!IS_WEB) return;
    document.documentElement.classList.toggle('page-locked', locked);
    return () => document.documentElement.classList.remove('page-locked');
  }, [locked]);
}

export function useScrolled(threshold = 12): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!IS_WEB) return;
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [threshold]);

  return scrolled;
}
