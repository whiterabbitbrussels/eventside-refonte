import { useCallback, useEffect, useRef, useState } from 'react';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Inclinaison 3D suivant la souris. Renvoie un ref à poser sur l'élément :
 * il tourne autour de son centre, sans jamais recalculer de layout.
 */
export function useTilt({ max = 10, scale = 1.02, glare = true } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || window.matchMedia('(hover: none)').matches) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${px * max * 2}deg) rotateX(${-py * max * 2}deg) scale(${scale})`;
      if (glare) {
        el.style.setProperty('--glare-x', `${(px + 0.5) * 100}%`);
        el.style.setProperty('--glare-y', `${(py + 0.5) * 100}%`);
        el.style.setProperty('--glare-o', '0.16');
      }
    };
    const onLeave = () => {
      el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)';
      if (glare) el.style.setProperty('--glare-o', '0');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [max, scale, glare]);

  return ref;
}

/** Compteur qui s'incrémente à la première apparition dans le viewport. */
export function useCountUp(target, { duration = 1400 } = {}) {
  const ref = useRef(null);
  const [value, setValue] = useState(reduced() ? target : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = null;
    let started = false;

    const run = (ts0) => {
      const step = (ts) => {
        const p = Math.min(1, (ts - ts0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setValue(Math.round(target * eased));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            requestAnimationFrame((ts) => run(ts));
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf != null) cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  return [ref, value];
}

/**
 * Remonte en haut à chaque changement de route (comportement multipage attendu).
 * On réaffirme la position sur les deux frames suivantes : en navigation
 * client, le nouveau document est plus court que l'ancien et l'ancrage de
 * scroll de Chrome ramène sinon la page à quelques centaines de pixels.
 */
export function useScrollTopOnRoute(key, enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;
    // 'instant' et non 'auto' : 'auto' délègue au scroll-behavior CSS (smooth),
    // ce qui ferait glisser la page pendant ~1s à chaque changement de route.
    const top = () => window.scrollTo({ top: 0, behavior: 'instant' });
    top();
    const r1 = requestAnimationFrame(() => {
      top();
      requestAnimationFrame(top);
    });
    const timers = [setTimeout(top, 90), setTimeout(top, 220)];
    return () => {
      cancelAnimationFrame(r1);
      timers.forEach(clearTimeout);
    };
  }, [key, enabled]);
}

/** Lueur douce qui suit le curseur (désactivée au tactile / reduced-motion). */
export function useCursorGlow() {
  const ref = useRef(null);
  const cb = useCallback((e) => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `translate3d(${e.clientX - 260}px,${e.clientY - 260}px,0)`;
  }, []);

  useEffect(() => {
    if (reduced() || window.matchMedia('(hover: none)').matches) return;
    const el = ref.current;
    if (el) el.style.opacity = '1';
    window.addEventListener('pointermove', cb, { passive: true });
    return () => window.removeEventListener('pointermove', cb);
  }, [cb]);

  return ref;
}
