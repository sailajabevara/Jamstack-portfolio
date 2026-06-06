import { useEffect, useRef } from 'react';

// Fires GTM scroll_depth events at 25 / 50 / 75 / 100 percent.
// Use in blog post template.
export default function useScrollDepth() {
  const fired = useRef(new Set());

  useEffect(() => {
    const MILESTONES = [25, 50, 75, 100];

    const check = () => {
      const scrolled = window.scrollY + window.innerHeight;
      const total    = document.documentElement.scrollHeight;
      const pct      = Math.round((scrolled / total) * 100);

      MILESTONES.forEach((m) => {
        if (pct >= m && !fired.current.has(m)) {
          fired.current.add(m);
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ event: 'scroll_depth', scroll_percent: m });
        }
      });
    };

    window.addEventListener('scroll', check, { passive: true });
    check();
    return () => window.removeEventListener('scroll', check);
  }, []);
}
