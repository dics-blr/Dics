import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo, SectionHeader } from '../components/Blocks';
import { Button } from '../components/ui/Button';
import {
  BRANDS,
  EVENTS,
  FACILITY_MEDIA,
  JOURNEY_INDUSTRY_TAGS,
  JOURNEY_MILESTONES,
  JOURNEY_STATS,
  MANUFACTURING_GALLERIES,
  OFFICE_GALLERIES,
  OFFICES,
  TEAM_ROLES,
} from '../data/site';

const VIEWBOX_W = 1000;
const COLS = 6;
const TOP_PAD = 80;
const ROW_GAP = 240;
const LEFT_X = 140;
const RIGHT_X = 860;
const ARC_SAG = 46;

const colorFor = (idx: number) => `var(--journey-${(idx % 8) + 1})`;

function JourneyTimeline() {
  const height =
    TOP_PAD + (Math.ceil(JOURNEY_MILESTONES.length / COLS) - 1) * ROW_GAP + 190;

  const points = JOURNEY_MILESTONES.map((_, idx) => {
    const row = Math.floor(idx / COLS);
    const col = idx % COLS;
    return {
      x: row % 2 === 0 ? LEFT_X + col * 144 : RIGHT_X - col * 144,
      y: TOP_PAD + row * ROW_GAP,
      r: row,
    };
  });

  const pathFor = (idx: number) => {
    const cur = points[idx];
    const next = points[idx + 1];
    if (cur.r !== next.r) {
      const radius = (next.y - cur.y) / 2;
      const sweep = cur.r % 2 === 0 ? 1 : 0;
      return `M${cur.x} ${cur.y} A${radius} ${radius} 0 0 ${sweep} ${next.x} ${next.y}`;
    }
    const midX = (cur.x + next.x) / 2;
    return `M${cur.x} ${cur.y} Q${midX} ${cur.y - ARC_SAG} ${next.x} ${next.y}`;
  };

  return (
    <>
      <div className="mt-10 hidden rounded-2xl border border-border bg-card p-4 shadow-card md:block">
        <div className="relative" style={{ height }}>
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${VIEWBOX_W} ${height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {points.slice(0, -1).map((_, idx) => (
              <path
                key={idx}
                d={pathFor(idx)}
                fill="none"
                stroke={colorFor(idx)}
                strokeWidth={12}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <ol className="contents">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const pt = points[idx];
              const style = {
                '--c': colorFor(idx),
                left: `${(pt.x / VIEWBOX_W) * 100}%`,
                top: pt.y,
              } as React.CSSProperties;
              return (
                <li key={milestone.year} className="absolute" style={style}>
                  <span className="absolute left-0 top-0 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[5px] border-[var(--c)] bg-card text-sm font-bold text-[var(--c)] shadow-lift">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="absolute left-0 top-8 w-36 -translate-x-1/2 text-center lg:w-40">
                    <p className="text-xl font-bold text-[var(--c)]">
                      {milestone.year}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold leading-snug text-foreground">
                      {milestone.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                      {milestone.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <ol className="relative mt-8 space-y-6 border-l-4 border-border pl-8 md:hidden">
        {JOURNEY_MILESTONES.map((milestone, idx) => (
          <li
            key={milestone.year}
            className="relative"
            style={{ '--c': colorFor(idx) } as React.CSSProperties}
          >
            <span className="absolute -left-[46px] top-0 grid h-9 w-9 place-items-center rounded-full border-4 border-[var(--c)] bg-card text-[11px] font-bold text-[var(--c)]">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <p className="text-lg font-bold text-[var(--c)]">{milestone.year}</p>
            <p className="text-sm font-semibold text-foreground">
              {milestone.title}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {milestone.text}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}

export default function EventsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={FACILITY_MEDIA.bangaloreManufacturingFloor}
          alt="Inside the DICS Bangalore manufacturing facility"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="container-site py-16 text-navy-foreground sm:py-24 lg:py-32">
          <p className="font-mono text-xs tracking-[0.02em] text-navy-muted">
            Digital Instruments &amp; Control Systems
          </p>
          <h1 className="mt-4 text-3xl font-bold text-navy-foreground sm:text-4xl md:text-6xl">
            Our Journey
          </h1>
          <p className="mt-4 text-xl font-medium">
            Since 1996. Together, moving industry forward.
          </p>
          <p className="mt-3 max-w-2xl text-navy-muted">
            From an automation firm in Bengaluru to a nationwide team of
            engineers, manufacturing specialists and technology partners.
          </p>
          <Button asChild variant="hero" size="xl" className="mt-8">
            <Link to="/contact-us">Meet our team</Link>
          </Button>
        </div>
      </section>

      <section className="border-b border-border bg-card">
        <div className="container-site grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {JOURNEY_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold text-primary">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-tech py-16 lg:py-20">
        <div className="container-site">
          <SectionHeader
            center
            eyebrow="Since 1996"
            title="Our Journey"
            intro="Three decades of partnerships, new offices and manufacturing growth."
          />
          <JourneyTimeline />
        </div>
      </section>

      <section className="container-site grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow">DICS</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Built on engineering. Grown through people.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Founded in 1996 with our head office in Bengaluru, DICS has grown
            through long-term technology partnerships, regional expansion and
            investment in our own manufacturing facilities.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Our nine independent offices serve Bengaluru, Chennai, Hyderabad,
            Mumbai, Coimbatore, Noida, Lucknow, Visakhapatnam and Pune. Six
            resident-engineer offices extend support to Hubballi, Mysuru,
            Mangaluru, Hosur, Puducherry and Penukonda.
          </p>
        </div>
        <img
          src={FACILITY_MEDIA.bangaloreManufacturingUnitExterior}
          alt="DICS manufacturing building in Bangalore"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-lg object-cover shadow-card"
        />
      </section>

      <section className="container-site py-16 lg:py-24">
        <SectionHeader
          eyebrow="Together as a team"
          title="300+ people. One shared purpose."
          intro="Experienced managers, application engineers, sales engineers, shop-floor technicians and support staff work together to support industrial automation across India. Women represent 26% of our team."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_ROLES.map((role) => (
            <div
              key={role.title}
              className="rounded-lg border border-border bg-card p-6"
            >
              <h3 className="text-lg font-semibold">{role.title}</h3>
              <p className="mt-2 font-semibold text-primary">{role.detail}</p>
              <p className="mt-1 text-sm text-muted-foreground">{role.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <p className="eyebrow">Industries we serve</p>
          <h2 className="mt-3 text-2xl font-bold">
            Automation across applications
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            {JOURNEY_INDUSTRY_TAGS.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border bg-tech px-4 py-2 text-sm font-medium"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-border bg-card py-16">
        <div className="container-site">
          <SectionHeader
            center
            eyebrow="Technology relationships"
            title="Our Technology Partners"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {BRANDS.map((brand) => (
              <Link
                key={brand.slug}
                to={`/our-brands/${brand.slug}`}
                className="flex h-24 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-tech"
              >
                <BrandLogo brand={brand} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-site py-16 lg:py-24">
        <SectionHeader
          eyebrow="Made with care"
          title="Inside our manufacturing facilities"
          intro="Our own facility photographs from Bangalore, Chennai and Mumbai."
        />
        <div className="mt-10 grid gap-10">
          {MANUFACTURING_GALLERIES.map((gallery) => (
            <div key={gallery.city}>
              <h3 className="text-xl font-semibold">{gallery.city}</h3>
              <p className="mt-1 flex gap-2 text-sm text-muted-foreground">
                <MapPin
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {gallery.address}
              </p>
              <div
                className={`mt-4 grid gap-4 ${
                  gallery.photos.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                }`}
              >
                {gallery.photos.map((photo, idx) => (
                  <img
                    key={photo}
                    src={photo}
                    alt={`${gallery.city} manufacturing facility photo ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-tech py-16 lg:py-24">
        <div className="container-site">
          <SectionHeader
            eyebrow="Across India"
            title="Local presence. Connected expertise."
            intro="Our independent offices are supported by a wider resident-engineer network."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {OFFICE_GALLERIES.map((officeGallery) => {
              const office = OFFICES.find((o) => o.city === officeGallery.city);
              const isSansree = office?.sansree;
              return (
                <article
                  key={officeGallery.city}
                  className={`overflow-hidden rounded-lg border bg-card ${
                    isSansree
                      ? 'border-t-4 border-sansree/50 border-t-sansree'
                      : 'border-border'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-1">
                    {officeGallery.photos.slice(0, 4).map((photo, idx) => (
                      <img
                        key={photo}
                        src={photo}
                        alt={`${officeGallery.label} office photo ${idx + 1}`}
                        loading="lazy"
                        className={`aspect-[4/3] w-full object-cover ${
                          officeGallery.photos.length === 3 && idx === 0
                            ? 'col-span-2 aspect-[8/3]'
                            : ''
                        }`}
                      />
                    ))}
                  </div>
                  <div className="p-6">
                    <h3
                      className={`text-lg font-semibold ${
                        isSansree ? 'text-sansree' : ''
                      }`}
                    >
                      {officeGallery.label}
                    </h3>
                    {office && (
                      <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                        {office.address && (
                          <li className="flex gap-2">
                            <MapPin
                              className="h-4 w-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            {office.address}
                          </li>
                        )}
                        {office.phone && (
                          <li className="flex gap-2">
                            <Phone
                              className="h-4 w-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            <span>
                              <a
                                href={office.phoneHref}
                                className="hover:text-primary"
                              >
                                {office.phone}
                              </a>
                              {office.altPhone && (
                                <>
                                  {' / '}
                                  <a
                                    href={office.altPhoneHref}
                                    className="hover:text-primary"
                                  >
                                    {office.altPhone}
                                  </a>
                                </>
                              )}
                            </span>
                          </li>
                        )}
                        <li className="flex gap-2">
                          <Mail
                            className="h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <a
                            href={`mailto:${office.email}`}
                            className="break-all hover:text-primary"
                          >
                            {office.email}
                          </a>
                        </li>
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link to="/contact-us">All offices &amp; contacts</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container-site py-16 lg:py-24">
        <SectionHeader eyebrow="News & Events" title="Our story continues" />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {EVENTS.map((ev) => (
            <Link
              key={ev.slug}
              to={`/events/${ev.slug}`}
              className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
            >
              <div className="aspect-[16/10] overflow-hidden bg-tech">
                <img
                  src={ev.cover}
                  alt={ev.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs tracking-[0.02em] text-primary">
                  {ev.eyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-bold group-hover:text-primary">
                  {ev.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {ev.summary}
                </p>
                <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-semibold text-primary">
                  Read more{' '}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
