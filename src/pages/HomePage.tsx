import * as React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Cpu,
  Gauge,
  MonitorSmartphone,
  Sliders,
  Workflow,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import {
  BrandLogo,
  CategoryCard,
  CountUp,
  Reveal,
  SectionHeader,
} from '../components/Blocks';
import {
  BRANDS,
  HERO_SLIDES,
  HOME_CATEGORY_SLUGS,
  INDUSTRIES,
  SITE,
  SITE_MEDIA,
} from '../data/site';
import { ALL_PRODUCTS, getCategory, getCategoryProducts } from '../lib/catalog';

const HERO_STATS = [
  { value: null as number | null, label: 'Established in Bangalore', suffix: '1996' },
  {
    value: ALL_PRODUCTS.length,
    label: 'Products in our online catalogue',
    suffix: '+',
  },
  { value: 8, label: 'Global automation brand associations', suffix: '' },
  { value: 11, label: 'Office locations listed across India', suffix: '' },
];

const CAPABILITIES = [
  {
    icon: Cpu,
    title: 'PLC & Controllers',
    text: 'Control logic for machines and process lines — new programs, migrations from obsolete controllers and I/O expansion.',
    to: 'plc-services',
  },
  {
    icon: MonitorSmartphone,
    title: 'HMI & SCADA',
    text: 'Operator screens, alarms and supervisory visibility so teams can see and act on process conditions.',
    to: 'hmi-services',
  },
  {
    icon: Gauge,
    title: 'VFD & AC Drives',
    text: 'Motor speed control, soft starting and drive commissioning to reduce mechanical stress and support energy-efficient operation.',
    to: 'vfd-services',
  },
  {
    icon: Sliders,
    title: 'Motion Control',
    text: 'Servo, stepper and multi-axis systems for positioning, indexing and synchronised motion.',
    to: 'servo-drive-services',
  },
  {
    icon: Workflow,
    title: 'System Integration',
    text: 'Electrical design, panel fabrication, software and commissioning delivered as one project.',
    to: 'factory-automation',
  },
  {
    icon: Bot,
    title: 'Robotics & Vision',
    text: 'Robot cells and machine vision for handling, assembly and inspection tasks.',
    to: 'robotics',
  },
];

function HeroSlideshow() {
  const [index, setIndex] = React.useState(0);
  const [autoPlay, setAutoPlay] = React.useState(false);

  React.useEffect(() => {
    setAutoPlay(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  React.useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  return (
    <section
      className="relative isolate overflow-hidden bg-foreground"
      aria-label="Industrial automation"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {HERO_SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt=""
            decoding="async"
            fetchPriority={i === 0 ? 'high' : 'low'}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-in-out motion-reduce:transition-none ${
              i === index ? 'animate-kenburns opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <div className="bg-hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="bg-hero-overlay-mobile absolute inset-0 -z-10 md:hidden"
        aria-hidden="true"
      />

      <div className="container-site relative py-16 md:py-28 lg:py-32">
        <div className="max-w-2xl">
          <p className="animate-rise font-mono text-xs tracking-[0.02em] text-brand">
            Digital Instruments &amp; Control Systems · Since {SITE.founded}
          </p>
          <h1
            className="animate-rise mt-4 text-3xl font-extrabold leading-[1.08] text-navy-foreground sm:mt-5 sm:text-4xl md:text-5xl lg:text-6xl"
            style={{ animationDelay: '120ms' }}
          >
            Intelligent Automation.
            <br />
            <span className="text-brand">Reliable Industrial Performance.</span>
          </h1>
          <p
            className="animate-rise mt-5 max-w-xl text-base leading-relaxed text-navy-foreground/90 sm:mt-6 md:text-lg"
            style={{ animationDelay: '240ms' }}
          >
            Discover industrial automation products, control technologies and engineering
            services that help manufacturers connect processes, improve operational
            visibility and build dependable production systems.
          </p>
          <div
            className="animate-rise mt-8 flex flex-wrap gap-3 sm:mt-9"
            style={{ animationDelay: '360ms' }}
          >
            <Button asChild variant="hero" size="xl">
              <Link to="/products">
                Explore Our Products <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <Link to="/request-a-quote">Send an Enquiry</Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 sm:mt-12 sm:gap-4">
          <div className="flex gap-1.5" role="group" aria-label="Choose background photograph">
            {HERO_SLIDES.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show ${slide.label}`}
                aria-current={i === index}
                onClick={() => {
                  setAutoPlay(false);
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? 'w-8 bg-brand'
                    : 'w-3 bg-navy-foreground/40 hover:bg-navy-foreground/70'
                }`}
              />
            ))}
          </div>
          <p
            className="font-mono text-[0.7rem] tracking-[0.02em] text-navy-foreground/80"
            aria-live="polite"
          >
            {HERO_SLIDES[index]?.label}
          </p>
        </div>
      </div>

      <div className="border-t border-navy-foreground/15 bg-foreground/55 backdrop-blur">
        <div className="container-site grid grid-cols-2 gap-x-6 gap-y-2 text-navy-foreground md:grid-cols-4 md:gap-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="py-4 md:py-6">
              <p className="font-display text-2xl font-bold text-brand md:text-3xl">
                {stat.value === null ? (
                  stat.suffix
                ) : (
                  <>
                    <CountUp value={stat.value} />
                    {stat.suffix}
                  </>
                )}
              </p>
              <p className="mt-1 text-xs text-navy-foreground/85 md:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSlideshow />

      <section className="py-16 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <img
              src={SITE_MEDIA.controlPanel}
              alt="Engineer commissioning a PLC control panel with a laptop"
              width={1200}
              height={896}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-lift"
            />
            <div className="animate-float shadow-lift absolute -bottom-6 right-2 hidden rounded-lg border-l-4 border-brand bg-navy p-6 text-navy-foreground md:block lg:-right-4">
              <p className="font-display text-4xl font-bold text-brand">30</p>
              <p className="text-sm text-navy-muted">years in industrial automation</p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <SectionHeader
              eyebrow="About DICS"
              title="An industrial automation partner built on three decades of field experience"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                Founded in 1996 in Bangalore, Digital Instruments &amp; Control Systems
                (DICS) was established to meet growing demand for robust automation and
                control solutions in manufacturing and process industries. The company
                initially represented Toshiba in India before associating with OMRON, Fuji
                Electric, Pro-face, Autonics, CKD, IDEC, Wöhner and PATLITE.
              </p>
              <p>
                Our head office operates from a 20,000 sq ft facility in Peenya, Bangalore,
                with manufacturing and testing capability. Alongside product supply, our
                engineers support PLC, HMI, SCADA, motion control and instrumentation
                projects — from retrofits to greenfield installations.
              </p>
            </div>
            <Button asChild variant="navy" size="lg" className="mt-8">
              <Link to="/about-us">
                More about DICS <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-tech py-20 lg:py-28">
        <div className="container-site">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeader
                eyebrow="Product portfolio"
                title="Product categories"
                intro="Automation, drives, sensing, power and signalling products from established manufacturers."
              />
              <Button asChild variant="outline">
                <Link to="/products">View full catalogue</Link>
              </Button>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {HOME_CATEGORY_SLUGS.map((slug, idx) => {
              const cat = getCategory(slug);
              if (!cat) return null;
              return (
                <Reveal key={slug} delay={(idx % 4) * 90} className="h-full">
                  <CategoryCard
                    c={cat}
                    image={cat.image ?? getCategoryProducts(cat)[0]?.images[0]}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-28">
        <div className="container-site">
          <Reveal>
            <SectionHeader
              eyebrow="Automation solutions"
              title="Engineering capabilities for connected, dependable production"
              intro="Each capability is delivered by DICS engineers and supported by products we supply — so specification, programming and commissioning stay in one place."
            />
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.title} delay={(idx % 3) * 90} className="h-full">
                  <Link
                    to={`/services/${cap.to}`}
                    className="group flex h-full flex-col bg-card p-6 transition-colors hover:bg-tech sm:p-8"
                  >
                    <Icon
                      className="h-8 w-8 text-primary transition-transform duration-300 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 text-xl font-semibold">{cap.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {cap.text}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-primary">
                      Learn more{' '}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-16">
        <div className="container-site">
          <Reveal>
            <SectionHeader
              center
              eyebrow="Leading automation manufacturers"
              title="Our Technology Partners"
            />
          </Reveal>
        </div>
        <div
          className="mt-10 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div className="animate-marquee flex w-max">
            {[...BRANDS, ...BRANDS].map((brand, idx) => (
              <Link
                key={`${brand.slug}-${idx}`}
                to={`/our-brands/${brand.slug}`}
                className="group flex h-28 w-64 shrink-0 flex-col items-center justify-center border-r border-border bg-card transition-colors hover:bg-tech"
                aria-hidden={idx >= BRANDS.length}
                tabIndex={idx >= BRANDS.length ? -1 : undefined}
              >
                <BrandLogo brand={brand} loading="eager" />
                <span className="mt-1 text-[0.7rem] tracking-normal text-muted-foreground">
                  {brand.origin}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeader eyebrow="Industries served" title="Sectors that rely on DICS" />
              <Button asChild variant="outline">
                <Link to="/industries">All industries</Link>
              </Button>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.filter((ind) => ind.image)
              .slice(0, 4)
              .map((ind, idx) => (
                <Reveal key={ind.slug} delay={idx * 90}>
                  <Link
                    to={`/industries#${ind.slug}`}
                    className="group relative block aspect-[3/4] overflow-hidden rounded-lg"
                  >
                    <img
                      src={ind.image}
                      alt={`${ind.name} production environment`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <h3 className="text-xl font-semibold text-navy-foreground">
                        {ind.name}
                      </h3>
                      <p className="mt-2 text-sm text-navy-muted">{ind.text}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
