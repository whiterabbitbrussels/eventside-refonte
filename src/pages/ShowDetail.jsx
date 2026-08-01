import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Footer, Marquee, Panel, SideDots } from '../components/Chrome.jsx';
import { Poster } from '../components/Poster.jsx';
import { DEMO_DATA, SHOWS, showBySlug } from '../data/site.js';
import { showGallery } from '../data/images.js';
import { formatDate, useI18n } from '../i18n/LanguageContext.jsx';
import { useActiveSection, scrollToId } from '../hooks/useScrollFx.js';
import { useTilt } from '../hooks/useTilt.js';

function DateRow({ entry, show }) {
  const { t, lang } = useI18n();
  const d = formatDate(entry.date, lang);
  const soldout = entry.status === 'soldout';
  return (
    <div className={`dateRow${soldout ? ' is-soldout' : ''}`}>
      <Poster show={show} className="poster--thumb" sizes="72px" />
      <div className="dateRow__date">
        <span className="display dateRow__day">{d.day}</span>
        <span className="dateRow__my">
          <span className="dateRow__month">{d.month}</span>
          <span className="dateRow__year">{d.year}</span>
        </span>
      </div>
      <div className="dateRow__where">
        <div className="dateRow__venue">{entry.venue}</div>
        <div className="dateRow__city">
          {entry.city} · {d.weekday} · {entry.time}
        </div>
      </div>
      <div className={`badge badge--${entry.status}`}>{t.show.status[entry.status]}</div>
      <button type="button" className="btn btn--small" disabled={soldout}>
        {t.show.book}
      </button>
    </div>
  );
}

export function ShowDetail() {
  const { slug } = useParams();
  const { t, lang } = useI18n();
  const show = showBySlug(slug);
  const [active, setActive] = useState(0);
  const onChange = useCallback((i) => setActive(i), []);
  useActiveSection(`show-${slug}`, onChange);
  const tilt = useTilt({ max: 9, scale: 1.01 });

  if (!show) {
    return (
      <Panel className="intro">
        <div className="intro__inner">
          <h1 className="display intro__title">{t.show.notFound}</h1>
          <Link to="/" className="btn btn--ghost">
            ← {t.show.back}
          </Link>
        </div>
      </Panel>
    );
  }

  const others = SHOWS.filter((s) => s.slug !== show.slug).slice(0, 3);
  const meta = show.meta[lang];
  const gallery = showGallery(show);
  const labels = [
    show.title,
    t.show.aboutTitle,
    ...(gallery.length ? [t.show.galleryTitle] : []),
    t.show.datesTitle,
    t.show.alsoTitle,
    t.footer.cta,
  ];

  return (
    <>
      <SideDots labels={labels} active={active} />

      <Panel className="showHero" strength={0.85}>
        <div className="showHero__inner">
          <div className="showHero__text">
            <Link to="/" className="backLink">
              ← {t.show.back}
            </Link>
            <div className="kicker kicker--boxed">{show.tag[lang]}</div>
            <h1 className="display showHero__title">{show.title}</h1>
            <p className="showHero__sub">{show.subtitle[lang]}</p>
            <div className="showHero__ctas">
              <button type="button" className="btn btn--primary" onClick={() => scrollToId('dates')}>
                {t.show.tickets}
              </button>
              <Link to="/salles" className="btn btn--outline">
                {t.nav.venues}
              </Link>
            </div>
          </div>
          <div className="showHero__visual" ref={tilt}>
            <Poster show={show} className="poster--hero" eager sizes="(max-width: 900px) 90vw, 46vw" />
          </div>
        </div>
      </Panel>

      <Panel className="showAbout">
        <div className="showAbout__bg" data-depth="0.12" aria-hidden="true" />
        <div className="showAbout__inner">
          <div className="kicker">{t.show.aboutTitle}</div>
          <p className="showAbout__blurb">{show.blurb[lang]}</p>
          <dl className="showAbout__meta">
            <div>
              <dt>{t.show.duration}</dt>
              <dd>{meta.duration}</dd>
            </div>
            <div>
              <dt>{t.show.genre}</dt>
              <dd>{meta.genre}</dd>
            </div>
            <div>
              <dt>{t.show.prod}</dt>
              <dd>{meta.prod}</dd>
            </div>
          </dl>
        </div>
      </Panel>

      {gallery.length > 0 && (
        <Panel className="galleryPanel">
          <div className="galleryPanel__inner">
            <div className="kicker">{t.show.galleryTitle}</div>
            <div className="galleryPanel__grid">
              {gallery.map((sourceUrl, i) => (
                <div key={sourceUrl} className="galleryPanel__cell" data-depth={0.04 + (i % 3) * 0.04}>
                  <Poster show={show} src={sourceUrl} className="poster--gallery" sizes="30vw" />
                </div>
              ))}
            </div>
          </div>
        </Panel>
      )}

      <Panel id="dates" className="datesPanel">
        <div className="datesPanel__inner">
          <div className="kicker">{t.show.datesTitle}</div>
          <h2 className="display datesPanel__title">{t.affiche.dates(show.dates.length)}</h2>
          <p className="datesPanel__sub">{t.show.datesSub}</p>
          <div className="datesPanel__list">
            {show.dates.map((d) => (
              <DateRow key={`${d.date}-${d.venue}`} entry={d} show={show} />
            ))}
          </div>
          {DEMO_DATA && <p className="demoNote">{t.show.demoNote}</p>}
        </div>
      </Panel>

      <Marquee text={t.marquee} speed={0.28} />

      <Panel className="alsoPanel">
        <div className="kicker alsoPanel__kicker">{t.show.alsoTitle}</div>
        <div className="alsoPanel__grid">
          {others.map((s, i) => (
            <Link key={s.slug} to={`/spectacle/${s.slug}`} className="alsoCard" data-depth={i === 1 ? 0.1 : 0.05}>
              <Poster show={s} className="poster--card" sizes="30vw" />
              <div className="alsoCard__body">
                <div className="kicker">{s.tag[lang]}</div>
                <div className="display alsoCard__title">{s.title}</div>
                <div className="alsoCard__sub">{s.subtitle[lang]}</div>
              </div>
            </Link>
          ))}
        </div>
      </Panel>

      <Panel className="closer" strength={0.7}>
        <Footer />
      </Panel>
    </>
  );
}
