import { useState } from 'react';
import { showSources } from '../data/images.js';

/**
 * Visuel de spectacle. Cascade : visuels rapatriés du site
 * (npm run fetch:images) → fichier local nommé à la main → URL du site actuel
 * → dégradé typographié. Jamais d'image cassée pendant une présentation.
 */
export function Poster({ show, className = '', style, sizes = '100vw', eager = false, src }) {
  const sources = src ? [src] : showSources(show);
  const [index, setIndex] = useState(0);
  const exhausted = index >= sources.length;

  if (exhausted) {
    return (
      <div className={`poster poster--fallback ${className}`} style={style} role="img" aria-label={show.title}>
        <span className="poster__fallbackTitle display">{show.title}</span>
      </div>
    );
  }

  return (
    <div className={`poster ${className}`} style={style}>
      <img
        src={sources[index]}
        alt={show.title}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setIndex((i) => i + 1)}
      />
      <span className="poster__grain" aria-hidden="true" />
    </div>
  );
}
