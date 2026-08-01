import { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';

/**
 * Lecture d'un flux HLS en fond de page.
 *
 * hls.js pour les navigateurs qui ne lisent pas HLS nativement, lecture
 * directe pour Safari. `ready` passe à false si le flux ne charge pas (hôte
 * injoignable, hors-ligne, page publiée derrière une CSP stricte) : le décor
 * dégradé sous la vidéo reste alors seul, sans trou noir ni image cassée.
 */
export function useHlsVideo(src, { enabled = true } = {}) {
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled || !src) return undefined;

    const play = () => {
      setReady(true);
      video.play().catch(() => {
        /* lecture auto refusée : l'image de fond reste, ce n'est pas bloquant */
      });
    };

    if (Hls.isSupported()) {
      const hls = new Hls({ capLevelToPlayerSize: true });
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, play);
      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (data?.fatal) {
          setReady(false);
          hls.destroy();
        }
      });
      return () => hls.destroy();
    }

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('loadedmetadata', play);
      video.addEventListener('error', () => setReady(false));
      return () => video.removeEventListener('loadedmetadata', play);
    }

    return undefined;
  }, [src, enabled]);

  return { videoRef, ready };
}
