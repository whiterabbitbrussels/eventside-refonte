import { useEffect } from 'react';

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Moteur d'animation au scroll, une seule boucle rAF pour toute la page.
 *
 * Attributs pilotés (posés directement dans le JSX) :
 *   data-reveal            -> le panneau émerge en 3D (translateZ / rotateX / scale / opacity)
 *   data-reveal-strength   -> multiplicateur d'intensité du reveal (défaut 1)
 *   data-spin="0.35"       -> rotation liée au scroll (deg par px, signe = sens)
 *   data-depth="0.2"       -> parallaxe verticale (fraction du décalage au centre du viewport)
 *   data-depth-x="0.1"     -> parallaxe horizontale (marquees, bandes de texte)
 *
 * Le ratio de reveal est borné par ce que le scroll peut réellement atteindre
 * (`lower`/`upper`), sinon le premier et le dernier panneau resteraient
 * définitivement en retrait — impossible de les amener au centre du viewport.
 */
export function useScrollFx(routeKey) {
  useEffect(() => {
    const reduced = prefersReduced();
    let frame = null;

    const apply = () => {
      frame = null;
      const vh = window.innerHeight;
      const centerY = vh / 2;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

      document.querySelectorAll('[data-reveal]').forEach((node) => {
        const r = node.getBoundingClientRect();
        const half = centerY + r.height / 2;
        const raw = (r.top + r.height / 2 - centerY) / half;
        const lower = -scrollY / half;
        const upper = (maxScroll - scrollY) / half;
        let ratio = Math.min(Math.max(raw, lower), upper);
        ratio = Math.max(-1, Math.min(1, ratio));
        const abs = Math.abs(ratio);
        const k = parseFloat(node.dataset.revealStrength || '1');

        if (reduced) {
          node.style.transform = 'none';
          node.style.opacity = '1';
        } else {
          // Trajectoire « boucle » : le panneau arrive du bas et du lointain,
          // passe plein cadre au centre, puis s'éloigne en montant.
          // L'exposant 1.7 aplatit la courbe autour du centre — le panneau
          // qu'on est en train de lire ne bouge presque pas, ceux qui voyagent
          // prennent toute la profondeur.
          const e = Math.pow(abs, 1.7);
          const dir = ratio >= 0 ? 1 : -1; // +1 : encore en bas · -1 : déjà passé
          // perspective() dans la transform (et non sur un ancêtre) : chaque
          // panneau a son propre point de fuite, sinon les panneaux éloignés du
          // centre du document partiraient en distorsion extrême.
          node.style.transform =
            `perspective(1200px) translate3d(0,${dir * 300 * e * k}px,${-950 * e * k}px) ` +
            `rotateX(${ratio * 9 * k}deg)`;
          node.style.opacity = String(Math.max(0.05, 1 - e * 0.82 * k));
        }
        node.style.setProperty('--reveal', String(1 - abs));
      });

      if (reduced) return;

      document.querySelectorAll('[data-spin]').forEach((node) => {
        const speed = parseFloat(node.dataset.spin) || 0;
        node.style.transform = `rotate(${scrollY * speed}deg)`;
      });

      document.querySelectorAll('[data-depth]').forEach((node) => {
        const depth = parseFloat(node.dataset.depth) || 0;
        const r = node.getBoundingClientRect();
        const offset = (r.top + r.height / 2 - centerY) * depth;
        node.style.transform = `translate3d(0,${-offset}px,0)`;
      });

      document.querySelectorAll('[data-depth-x]').forEach((node) => {
        const depth = parseFloat(node.dataset.depthX) || 0;
        node.style.transform = `translate3d(${-scrollY * depth}px,0,0)`;
      });
    };

    const request = () => {
      if (frame == null) frame = requestAnimationFrame(apply);
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    // deux passes : une immédiate, une après la mise en page des polices/images
    apply();
    const settle = setTimeout(apply, 120);

    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame != null) cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
  }, [routeKey]);
}

/** Index du panneau `[data-reveal][data-dot]` le plus proche du centre du viewport. */
export function useActiveSection(routeKey, onChange) {
  useEffect(() => {
    let frame = null;
    let last = -1;
    const scan = () => {
      frame = null;
      const nodes = document.querySelectorAll('[data-dot]');
      const centerY = window.innerHeight / 2;
      let best = -1;
      let bestDist = Infinity;
      nodes.forEach((node, i) => {
        const r = node.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - centerY);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      if (best !== last) {
        last = best;
        onChange(best);
      }
    };
    const request = () => {
      if (frame == null) frame = requestAnimationFrame(scan);
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    scan();
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame != null) cancelAnimationFrame(frame);
    };
  }, [routeKey, onChange]);
}

function centerOn(node) {
  if (!node) return;
  const r = node.getBoundingClientRect();
  const top = r.top + window.scrollY - Math.max(0, (window.innerHeight - r.height) / 2);
  window.scrollTo({ top, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

export function scrollToDot(index) {
  centerOn(document.querySelectorAll('[data-dot]')[index]);
}

/**
 * Défilement vers une section par id.
 * On n'utilise jamais href="#id" : le routeur est un HashRouter, un lien
 * d'ancre écraserait la route courante (#/salles -> #mission).
 */
export function scrollToId(id) {
  centerOn(document.getElementById(id));
}
