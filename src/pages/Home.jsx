import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Footer, Marquee, Panel, SideDots, SpinnerRing } from '../components/Chrome.jsx';
import { Poster } from '../components/Poster.jsx';
import { SHOWS, STATS, VENUES, nextDate } from '../data/site.js';
import { formatDate, useI18n } from '../i18n/LanguageContext.jsx';
import { useActiveSection, scrollToId } from '../hooks/useScrollFx.js';
import { useCountUp, useTilt } from '../hooks/useTilt.js';

function Stat({ stat }) {
  const { t } = useI18n();
  const [ref, value] = useCountUp(stat.value);
  return (
    <div className="stat" ref={ref}>
      <div className="display stat__num">
        {value}
        {stat.suffix}
      </div>
      <div className="stat__label">{t.stats[stat.key]}</div>
    </div>
  );
}

function ShowPanel({ show, index }) {
  const { t, lang } = useI18n();
  const tilt = useTilt({ max: 8 });
  const flip = index % 2 === 1;
  const next = nextDate(show);
  const d = formatDate(next.date, lang);

  return (
    <Panel className={`showPanel${flip ? ' showPanel--flip' : ''}`}>
      <div className="showPanel__inner">
        <div className="showPanel__text">
          <div className="showPanel__index display">{String(index + 1).padStart(2, '0')}</div>
          <div className="kicker">{show.tag[lang]}</div>
          <h2 className="display showPanel__title">{show.title}</h2>
          <p className="showPanel__sub">{show.subtitle[lang]}</p>
          <div className="showPanel__meta">
            <span className="pill">{t.affiche.dates(show.dates.length)}</span>
            <span className="showPanel__next">
              {t.show.status[next.status]} · {d.long} · {next.venue}, {next.city}
            </span>
          </div>
          <Link to={`/spectacle/${show.slug}`} className="btn btn--ghost">
            {t.affiche.discover} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <Link to={`/spectacle/${show.slug}`} className="showPanel__visual" ref={tilt} aria-label={show.title}>
          <Poster show={show} className="poster--panel" sizes="(max-width: 900px) 90vw, 42vw" />
        </Link>
      </div>
    </Panel>
  );
}

export function Home() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const onChange = useCallback((i) => setActive(i), []);
  useActiveSection('home', onChange);

  // arrivée depuis une autre page avec une cible de section (nav "Notre mission")
  const target = useLocation().state?.scrollTo;
  useEffect(() => {
    if (!target) return undefined;
    const timer = setTimeout(() => scrollToId(target), 120);
    return () => clearTimeout(timer);
  }, [target]);

  const labels = [
    t.hero.kicker,
    t.stats.concerts,
    t.affiche.kicker,
    ...SHOWS.map((s) => s.title),
    t.mission.kicker,
    t.venues.kicker,
    t.footer.cta,
  ];

  return (
    <>
      <SideDots labels={labels} active={active} />

      <Panel className="hero" strength={0.85}>
        <div className="hero__inner">
          <div className="kicker kicker--boxed">{t.hero.kicker}</div>
          <h1 className="display hero__title">{t.hero.headline}</h1>
          <p className="hero__sub">{t.hero.sub}</p>
          <div className="hero__ctas">
            <button type="button" className="btn btn--primary" onClick={() => scrollToId('affiche')}>
              {t.hero.cta1}
            </button>
            <Link to="/salles" className="btn btn--outline">
              {t.hero.cta2}
            </Link>
          </div>
          <div className="hero__hint">↓ {t.hero.scrollHint}</div>
        </div>
      </Panel>

      <Panel className="statsPanel" strength={0.6}>
        <div className="statsPanel__grid">
          {STATS.map((s) => (
            <Stat key={s.key} stat={s} />
          ))}
        </div>
      </Panel>

      <Panel id="affiche" className="intro" strength={0.8}>
        <div className="intro__inner">
          <div className="kicker">{t.affiche.kicker}</div>
          <h2 className="display intro__title">{t.affiche.title}</h2>
          <p className="intro__sub">{t.affiche.sub}</p>
          <div className="intro__strip">
            {SHOWS.map((s) => (
              <Link key={s.slug} to={`/spectacle/${s.slug}`} className="chip">
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </Panel>

      {SHOWS.map((show, i) => (
        <ShowPanel key={show.slug} show={show} index={i} />
      ))}

      <Panel id="mission" className="mission">
        <SpinnerRing size={240} spin={-0.5} className="mission__spinner" />
        <div className="mission__inner">
          <div className="kicker">{t.mission.kicker}</div>
          <h2 className="display mission__title">{t.mission.title}</h2>
          <p className="mission__body">{t.mission.body}</p>
          <div className="mission__pillars">
            {t.mission.pillars.map((p) => (
              <div key={p.t} className="pillar">
                <div className="pillar__t display">{p.t}</div>
                <div className="pillar__d">{p.d}</div>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <Marquee text={t.marquee} speed={0.32} />

      <Panel className="venuesPanel">
        <div className="venuesPanel__head">
          <div className="kicker">{t.venues.kicker}</div>
          <h2 className="display venuesPanel__title">{t.venues.title}</h2>
          <p className="venuesPanel__sub">{t.venues.sub}</p>
        </div>
        <div className="venuesPanel__grid">
          {VENUES.map((v, i) => (
            <Link key={v.slug} to="/salles" className="venueCard" data-depth={i % 2 ? 0.05 : 0.09}>
              <div className="venueCard__name">{v.name}</div>
              <div className="venueCard__city">
                {v.city} · {v.country}
              </div>
              <div className="venueCard__cap">
                {v.capacity} {t.venues.capacity}
              </div>
            </Link>
          ))}
        </div>
        <Link to="/salles" className="btn btn--ghost venuesPanel__cta">
          {t.venues.all} <span aria-hidden="true">→</span>
        </Link>
      </Panel>

      <Panel className="closer" strength={0.7}>
        <Footer />
      </Panel>
    </>
  );
}
