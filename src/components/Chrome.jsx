import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/LanguageContext.jsx';
import { scrollToDot, scrollToId } from '../hooks/useScrollFx.js';
import { useCursorGlow } from '../hooks/useTilt.js';
import { useHlsVideo } from '../hooks/useHlsVideo.js';

export function Header() {
  const { t, toggle } = useI18n();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // "Notre mission" vit sur l'accueil : on y retourne d'abord si besoin, et
  // c'est l'accueil qui fait défiler (via location.state) — sinon la remise à
  // zéro du scroll de changement de route annulerait le défilement.
  const goToMission = () => {
    if (pathname === '/') return scrollToId('mission');
    navigate('/', { state: { scrollTo: 'mission' } });
  };

  return (
    <header className="hdr">
      <Link to="/" className="hdr__logo display" aria-label="Eventside — accueil">
        EVENTSIDE
      </Link>
      <nav className="hdr__nav" aria-label={t.nav.shows}>
        <NavLink to="/" end className={({ isActive }) => `hdr__link${isActive ? ' is-active' : ''}`}>
          {t.nav.shows}
        </NavLink>
        <NavLink to="/salles" className={({ isActive }) => `hdr__link${isActive ? ' is-active' : ''}`}>
          {t.nav.venues}
        </NavLink>
        <button type="button" className="hdr__link hdr__link--sub hdr__link--btn" onClick={goToMission}>
          {t.nav.about}
        </button>
        <button type="button" className="hdr__lang" onClick={toggle} aria-label="Changer de langue">
          {t.langLabel}
        </button>
      </nav>
    </header>
  );
}

/** Panneau qui émerge en profondeur au scroll. */
export function Panel({ id, children, className = '', dot = true, strength = 1, style }) {
  return (
    <section
      id={id}
      className={`panel ${className}`}
      data-reveal=""
      data-reveal-strength={strength}
      {...(dot ? { 'data-dot': '' } : {})}
      style={style}
    >
      {children}
    </section>
  );
}

export function SideDots({ labels, active }) {
  if (!labels?.length) return null;
  // Portail vers <body> : les panneaux sont transformés en 3D, et un ancêtre
  // transformé devient bloc conteneur — la nav resterait collée au panneau.
  return createPortal(
    <nav className="dots" aria-label="Navigation par section">
      {labels.map((label, i) => (
        <button
          key={label + i}
          type="button"
          className={`dots__dot${i === active ? ' is-active' : ''}`}
          onClick={() => scrollToDot(i)}
          aria-current={i === active ? 'true' : undefined}
        >
          <span className="dots__tip">{label}</span>
        </button>
      ))}
    </nav>,
    document.body,
  );
}

export function Marquee({ text, speed = 0.18 }) {
  const line = `${text} `.repeat(10);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track display" data-depth-x={speed}>
        {line}
      </div>
    </div>
  );
}

/** Flux vidéo de fond. Remplacer par une captation Eventside le moment venu. */
export const BACKDROP_VIDEO =
  'https://stream.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g.m3u8';

/**
 * Décor de fond, monté une seule fois dans App (hors des routes) : il reste
 * en place d'une page à l'autre, la vidéo ne se recharge jamais.
 *
 * Empilement, du fond vers la surface :
 *   1. dégradé de repli — seul visible si la vidéo ne charge pas
 *   2. vidéo HLS (opacité 60 %, object-fit cover)
 *   3. voile noir 60 % + flou léger
 *   4. deux halos sourds (bleu / indigo) en mix-blend-screen
 *   5. disque lumineux qui tourne avec le scroll
 *   6. voile radial final, qui protège le contraste du texte
 */
export function StageBackdrop() {
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { videoRef, ready } = useHlsVideo(BACKDROP_VIDEO, { enabled: !reduced });

  return (
    <div className="backdrop" aria-hidden="true">
      <span className="backdrop__fallback" />
      <video
        ref={videoRef}
        className={`backdrop__video${ready ? ' is-ready' : ''}`}
        muted
        loop
        playsInline
        preload="metadata"
      />
      <span className="backdrop__videoScrim" />
      <span className="backdrop__halo backdrop__halo--a" />
      <span className="backdrop__halo backdrop__halo--b" />
      <span className="backdrop__disc" data-spin="0.055" />
      <span className="backdrop__ring" data-spin="-0.09" />
      <span className="backdrop__dashed" data-spin="0.03" />
      <span className="backdrop__core" />
      <span className="backdrop__scrim" />
    </div>
  );
}

/** Petit anneau "spinner" à bord accentué, sens de rotation inverse. */
export function SpinnerRing({ size = 220, spin = -0.5, className = '', style }) {
  return (
    <span
      className={`spinner ${className}`}
      data-spin={spin}
      style={{ width: size, height: size, ...style }}
      aria-hidden="true"
    />
  );
}

/** Cube 3D dont la rotation suit le scroll (page Salles). */
export function ScrollCube({ size = 200, spin = 0.22 }) {
  const half = size / 2;
  const faces = [
    `translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];
  return (
    <div className="cube" style={{ width: size, height: size }} aria-hidden="true">
      <div className="cube__body" data-spin={spin}>
        {faces.map((transform, i) => (
          <span key={i} className="cube__face" style={{ transform, width: size, height: size }} />
        ))}
      </div>
    </div>
  );
}

export function CursorGlow() {
  const ref = useCursorGlow();
  return <div ref={ref} className="cursorGlow" aria-hidden="true" />;
}

export function Footer() {
  const { t } = useI18n();
  return (
    <>
      <div className="footCta">
        <h2 className="display footCta__title">{t.footer.title}</h2>
        <Link to="/" className="btn btn--primary">
          {t.footer.cta}
        </Link>
      </div>
      <footer className="foot">
        <div className="foot__grid">
          <div>
            <div className="display foot__logo">EVENTSIDE</div>
            <p className="foot__legal">{t.footer.legal}</p>
          </div>
          {t.footer.cols.map((col) => (
            <div key={col.t}>
              <div className="foot__colTitle">{col.t}</div>
              <ul className="foot__list">
                {col.links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </>
  );
}
