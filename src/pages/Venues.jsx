import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Footer, Marquee, Panel, ScrollCube, SideDots, SpinnerRing } from '../components/Chrome.jsx';
import { DEMO_DATA, VENUES, datesForVenue } from '../data/site.js';
import { venueImage } from '../data/images.js';
import { Poster } from '../components/Poster.jsx';
import { formatDate, useI18n } from '../i18n/LanguageContext.jsx';
import { useActiveSection } from '../hooks/useScrollFx.js';
import { useTilt } from '../hooks/useTilt.js';

function VenuePanel({ venue, index }) {
  const { t, lang } = useI18n();
  const tilt = useTilt({ max: 6, scale: 1.01 });
  const programme = datesForVenue(venue.name).slice(0, 3);
  const flip = index % 2 === 1;
  const photo = venueImage(venue);

  return (
    <Panel className={`venuePanel${flip ? ' venuePanel--flip' : ''}`}>
      <div className="venuePanel__inner">
        <div className="venuePanel__text">
          <div className="venuePanel__index display">{String(index + 1).padStart(2, '0')}</div>
          <div className="kicker">
            {venue.city} · {venue.country}
          </div>
          <h2 className="display venuePanel__title">{venue.name}</h2>
          <p className="venuePanel__blurb">{venue.blurb[lang]}</p>
          <div className="venuePanel__stats">
            <span className="pill">
              {venue.capacity} {t.venues.capacity}
            </span>
            <span className="pill pill--ghost">{t.affiche.dates(programme.length)}</span>
          </div>
        </div>

        <div className="venuePanel__card" ref={tilt} data-depth={flip ? 0.06 : 0.1}>
          <div
            className={`venuePanel__cardHead${photo ? ' has-photo' : ''}`}
            style={photo ? { backgroundImage: `url(${photo})` } : undefined}
          >
            <span className="venuePanel__cardCity display">{venue.city}</span>
            <span className="venuePanel__cardCap">
              {venue.capacity} {t.venues.capacity}
            </span>
          </div>
          <div className="venuePanel__prog">
            <div className="venuePanel__progTitle">{t.venues.programme}</div>
            {programme.map((entry) => {
              const d = formatDate(entry.date, lang);
              return (
                <Link key={`${entry.date}-${entry.show.slug}`} to={`/spectacle/${entry.show.slug}`} className="progRow">
                  <Poster show={entry.show} className="poster--chip" sizes="44px" />
                  <span className="progRow__date">
                    {d.day} {d.month}
                  </span>
                  <span className="progRow__title">{entry.show.title}</span>
                  <span className="progRow__go" aria-hidden="true">
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </Panel>
  );
}

export function Venues() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const onChange = useCallback((i) => setActive(i), []);
  useActiveSection('venues', onChange);

  const cities = new Set(VENUES.map((v) => v.city)).size;
  const countries = new Set(VENUES.map((v) => v.country)).size;
  const labels = [t.venues.hero.kicker, ...VENUES.map((v) => v.name), t.venues.mapTitle, t.venues.proKicker, t.footer.cta];

  return (
    <>
      <SideDots labels={labels} active={active} />

      <Panel className="venuesHero" strength={0.85}>
        <div className="venuesHero__inner">
          <div className="venuesHero__text">
            <div className="kicker kicker--boxed">{t.venues.hero.kicker}</div>
            <h1 className="display venuesHero__title">{t.venues.hero.headline}</h1>
            <p className="venuesHero__sub">{t.venues.hero.sub}</p>
            <div className="venuesHero__counts">
              <span className="pill">{t.venues.venuesCount(VENUES.length)}</span>
              <span className="pill pill--ghost">{t.venues.citiesCount(cities, countries)}</span>
            </div>
          </div>
          <div className="venuesHero__cube">
            <ScrollCube size={210} spin={0.22} />
          </div>
        </div>
      </Panel>

      {VENUES.map((v, i) => (
        <VenuePanel key={v.slug} venue={v} index={i} />
      ))}

      <Marquee text={t.marquee} speed={0.3} />

      <Panel className="mapPanel">
        <SpinnerRing size={200} spin={-0.42} className="mapPanel__spinner" />
        <div className="mapPanel__inner">
          <div className="kicker">{t.venues.kicker}</div>
          <h2 className="display mapPanel__title">{t.venues.mapTitle}</h2>
          <p className="mapPanel__sub">{t.venues.mapSub}</p>
          <div className="mapPanel__cities">
            {VENUES.map((v, i) => (
              <div key={v.slug} className="cityTag" data-depth={0.04 + (i % 3) * 0.03}>
                <span className="cityTag__dot" />
                <span className="cityTag__name">{v.city}</span>
                <span className="cityTag__venue">{v.name}</span>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <Panel className="proPanel">
        <div className="proPanel__inner">
          <div className="kicker">{t.venues.proKicker}</div>
          <h2 className="display proPanel__title">{t.venues.proTitle}</h2>
          <p className="proPanel__body">{t.venues.proBody}</p>
          <a href="mailto:info@eventside.be" className="btn btn--primary">
            {t.venues.proCta}
          </a>
          {DEMO_DATA && <p className="demoNote">{t.show.demoNote}</p>}
        </div>
      </Panel>

      <Panel className="closer" strength={0.7}>
        <Footer />
      </Panel>
    </>
  );
}
