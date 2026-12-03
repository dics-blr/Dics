import * as React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Cpu,
  Droplets,
  Gauge,
  Hospital,
  House,
  Layers,
  Mail,
  Monitor,
  Package,
  Phone,
  Settings,
  ShoppingBag,
  Volume2,
  Wrench,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Breadcrumbs, ProductCard, SectionHeader } from '../components/Blocks';
import { SITE, SITE_MEDIA } from '../data/site';
import { getProduct, type Product } from '../lib/catalog';

const HERO_STATS = [
  { value: 'Up to 11', label: 'floors per controller' },
  { value: '200 / 400 V', label: 'single & three-phase' },
  { value: 'Single / duplex', label: 'control method' },
  { value: 'IoT ready', label: 'G-Cloud monitoring' },
];

const ANCHOR_NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'controllers', label: 'Controllers' },
  { id: 'machines', label: 'Traction machines' },
  { id: 'fixtures', label: 'Fixtures' },
  { id: 'drives', label: 'Lift drives' },
  { id: 'support', label: 'How we work' },
  { id: 'faq', label: 'FAQ' },
];

const OVERVIEW_CARDS = [
  {
    id: 'controllers',
    icon: Cpu,
    title: 'Integrated controllers',
    text: 'DICS STEP controllers in horizontal, slim and compact formats.',
  },
  {
    id: 'machines',
    icon: Settings,
    title: 'Traction machines',
    text: 'APSON gearless machines — Eco Strong, Zero-figure and Inner rotor.',
  },
  {
    id: 'fixtures',
    icon: Monitor,
    title: 'Landing & car fixtures',
    text: 'STEP Comfort hall indicators and car operating panels.',
  },
  {
    id: 'drives',
    icon: Gauge,
    title: 'Lift drives',
    text: 'Fuji Electric inverters for induction and PM lift motors.',
  },
];

const CONTROLLER_FORMATS = [
  {
    image: SITE_MEDIA.elevatorCtrlMain,
    name: 'Horizontal cabinet',
    size: '650 × 520 × 240 mm',
    text: 'Wide wall-mounted cabinet for machine rooms with horizontal wall space.',
  },
  {
    image: SITE_MEDIA.elevatorCtrlSlim,
    name: 'Slim vertical cabinet',
    size: '1200 × 320 × 240 mm',
    text: 'Tall, narrow cabinet for machine-room-less lifts and tight shafts.',
  },
  {
    image: SITE_MEDIA.elevatorCtrlSmall,
    name: 'Compact board panel',
    size: 'Board-level panel',
    text: 'Controller board and switchgear on a compact panel for modernisation work.',
  },
];

const SYSTEM_INCLUDES = [
  'G-Cloud IoT system',
  'Straight elevator control system solutions',
  'Human machine interface',
  'STEP series door operators',
  'Escalator control system',
  'Elevator cable harness',
];

const CONTROLLER_SPECS: [string, string][] = [
  ['Power supply', 'Single-phase / three-phase, 200 V and 400 V'],
  ['Floors', 'Up to 11 floors, parallel controller'],
  ['Motor type', 'Synchronous / asynchronous'],
  ['Motor brake', 'DC 110 V ≤ 2.5 A, DC 185 / 205 V ≤ 2.5 A'],
  ['Door operator', 'AC 220 V frequency-conversion door operator'],
  ['Control method', 'Single / duplex'],
  ['Options', 'IoT, one-touch calling and more'],
  [
    'Dimensions',
    'Vertical 1200 × 320 × 240 mm · horizontal 650 × 520 × 240 mm',
  ],
];

const APSON_SERIES = [
  {
    name: 'Eco Strong series',
    image: SITE_MEDIA.elevatorApsonEco,
    darkBg: true,
    text: 'Robust gearless traction machine for everyday passenger lifts.',
  },
  {
    name: 'Zero-figure series',
    image: SITE_MEDIA.elevatorApsonZero,
    darkBg: false,
    text: 'Flat, space-saving gearless machine for compact installations.',
  },
  {
    name: 'Inner rotor series',
    image: SITE_MEDIA.elevatorApsonInner,
    darkBg: false,
    text: 'Inner-rotor gearless design with a finned, cooled housing.',
  },
];

const WHY_GEARLESS = [
  {
    icon: Droplets,
    title: 'No gearbox oil',
    text: 'Direct drive removes the gearbox and its oil changes.',
  },
  {
    icon: Volume2,
    title: 'Quiet running',
    text: 'Smooth, low-noise travel for passengers and residents.',
  },
  {
    icon: Zap,
    title: 'Energy efficient',
    text: 'Fewer moving parts and less loss than geared machines.',
  },
  {
    icon: Building2,
    title: 'Compact',
    text: 'Smaller footprint in the machine room or shaft.',
  },
];

const FIXTURE_SPECS: [string, string][] = [
  [
    'Hall indicators',
    'LSA127, LSE527, LSA128 and CEA128 — hairline, glass or matt faceplates.',
  ],
  [
    'Car operating panels',
    'E112 series, E101/102 series, LSE101 and CEE101, including full-wall panels.',
  ],
  [
    'Clear to use',
    'High display-window ratio, 9-grid button layout and icon nameplates.',
  ],
  [
    'Finishes & mounting',
    'Embedded or surface mounting, in black or white acrylic and stainless steel.',
  ],
];

const APPLICATIONS = [
  { icon: House, title: 'Residential apartments' },
  { icon: Building2, title: 'Commercial offices' },
  { icon: Hospital, title: 'Hospitals' },
  { icon: ShoppingBag, title: 'Hotels & malls' },
  { icon: Wrench, title: 'Lift modernisation' },
];

const SUPPORT_STEPS = [
  {
    icon: Compass,
    title: 'Understand the lift',
    text: 'Floors, load, speed, motor type and site conditions.',
  },
  {
    icon: Cpu,
    title: 'Select the package',
    text: 'Controller, machine, fixtures and drive that work together.',
  },
  {
    icon: Package,
    title: 'Supply',
    text: 'Genuine products from our partners, with documents.',
  },
  {
    icon: ClipboardCheck,
    title: 'Start-up support',
    text: 'Help with wiring, parameter setting and first runs.',
  },
  {
    icon: Phone,
    title: 'After-sales service',
    text: 'Spares, troubleshooting and repairs from our offices.',
  },
];

const FAQS = [
  {
    q: 'How many floors can a DICS STEP controller handle?',
    a: 'Up to 11 floors, with a parallel controller. Single and duplex control methods are available.',
  },
  {
    q: 'Does it work with both PM and induction motors?',
    a: 'Yes. The STEP controller supports synchronous (PM) and asynchronous (induction) motors, and pairs with Fuji Electric lift drives.',
  },
  {
    q: 'Which power supplies are supported?',
    a: 'Single-phase and three-phase supplies at 200 V and 400 V.',
  },
  {
    q: 'Can I monitor the lift remotely?',
    a: 'The G-Cloud IoT system and one-touch calling are available as options on STEP controllers.',
  },
  {
    q: 'Can you help upgrade an existing lift?',
    a: 'Yes. Share the current controller, motor and drive details, and our engineers will suggest a suitable replacement package.',
  },
];

const PILL_LINK_CLS =
  'rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary';

export default function ElevatorsPage() {
  const liftDrives: Product[] = [
    'fuji-frenic-lift-lm1s',
    'fuji-frenic-mini-lift',
    'fuji-frenic-ace-galm3x',
  ]
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p));

  const primaryPhone = SITE.phones[0];
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
        <img
          src={SITE_MEDIA.elevatorLobby}
          alt="Modern lift lobby with stainless steel elevator doors"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="bg-banner-fade absolute inset-0 -z-10" aria-hidden="true" />
        <div className="container-site py-14 lg:py-24">
          <Breadcrumbs
            crumbs={[{ label: 'Products', to: '/products' }, { label: 'Elevators' }]}
          />
          <p className="mt-8 font-mono text-xs tracking-[0.02em] text-navy-muted">
            Elevators &amp; Vertical Transportation
          </p>
          <h1 className="mt-2 max-w-2xl text-3xl font-bold text-navy-foreground md:text-5xl">
            Integration solutions for elevators
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-muted md:text-lg">
            Controllers, gearless traction machines, landing and car fixtures, and lift
            drives — matched, supplied and supported by one engineering partner.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="lg">
              <Link to="/request-a-quote">
                Send an enquiry <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <a href={primaryPhone.href}>
                <Phone /> {primaryPhone.label}
              </a>
            </Button>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {HERO_STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-white/25 bg-navy/55 p-3 backdrop-blur-sm"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-base font-bold text-navy-foreground md:text-lg">
                  {s.value}
                </dd>
                <dd className="mt-0.5 text-xs text-navy-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <nav aria-label="On this page" className="border-b border-border bg-tech">
        <div className="container-site flex gap-2 overflow-x-auto py-3">
          {ANCHOR_NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={`shrink-0 ${PILL_LINK_CLS}`}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="overview" className="container-site scroll-mt-28 py-12 sm:py-14 lg:scroll-mt-44 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="What we supply"
              title="From the machine room to the landing"
              intro="One partner for the parts that make a lift run — chosen to work together, so installation and service stay simple."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {OVERVIEW_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <li key={card.title}>
                    <a
                      href={`#${card.id}`}
                      className="group flex h-full gap-4 rounded-xl border border-border bg-card p-5 shadow-card transition hover:border-primary/40"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-tech text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-base font-semibold group-hover:text-primary">
                          {card.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                          {card.text}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <img
            src={SITE_MEDIA.elevatorMachineRoom}
            alt="Elevator machine room with control cabinet and gearless traction machine"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift"
          />
        </div>
      </section>

      <section id="controllers" className="scroll-mt-28 bg-tech py-12 sm:py-14 lg:scroll-mt-44 lg:py-20">
        <div className="container-site">
          <SectionHeader
            eyebrow="DICS STEP"
            title="Integrated elevator controller"
            intro="One controller platform in three formats, to suit the machine room, the shaft or an upgrade."
          />

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {CONTROLLER_FORMATS.map((fmt) => (
              <li
                key={fmt.name}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card"
              >
                <div className="border-b border-border bg-white p-4">
                  <img
                    src={fmt.image}
                    alt={`DICS STEP ${fmt.name.toLowerCase()}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-md object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold">{fmt.name}</h3>
                  <p className="mt-1 font-mono text-xs font-medium text-primary">
                    {fmt.size}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {fmt.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-xl border border-border bg-card p-6 shadow-card lg:p-8">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <SlidersIcon className="h-5 w-5 text-primary" /> Technical specifications
              </h3>
              <dl className="mt-5 divide-y divide-border">
                {CONTROLLER_SPECS.map(([label, val]) => (
                  <div
                    key={label}
                    className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4"
                  >
                    <dt className="text-sm font-semibold text-navy">{label}</dt>
                    <dd className="text-sm text-muted-foreground">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-card lg:p-8">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Layers className="h-5 w-5 text-primary" aria-hidden="true" /> System
                includes
              </h3>
              <ul className="mt-5 space-y-3">
                {SYSTEM_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-tech text-primary">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8 w-full">
                <Link to="/request-a-quote">
                  Ask for a controller quote <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="machines" className="container-site scroll-mt-28 py-12 sm:py-14 lg:scroll-mt-44 lg:py-20">
        <SectionHeader
          eyebrow="APSON"
          title="Gearless traction machines"
          intro="Three series of gearless machines. Tell us the load, speed and roping, and we'll suggest the right model."
        />

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {APSON_SERIES.map((series) => (
            <li
              key={series.name}
              className="overflow-hidden rounded-xl border border-border bg-card shadow-card"
            >
              <div
                className={`border-b border-border p-3 ${
                  series.darkBg ? 'bg-[#17191d]' : 'bg-[#d9dde2]'
                }`}
              >
                <img
                  src={series.image}
                  alt={`APSON ${series.name} gearless traction machine`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-contain"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold">{series.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {series.text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-xl border border-border border-l-4 border-l-primary bg-tech p-6 lg:p-8">
          <h3 className="text-base font-semibold text-navy">Why gearless?</h3>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_GEARLESS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex gap-3">
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-sm font-semibold">{item.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {item.text}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="fixtures" className="scroll-mt-28 bg-tech py-12 sm:py-14 lg:scroll-mt-44 lg:py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
              <div className="bg-white p-3">
                <img
                  src={SITE_MEDIA.elevatorFixtures}
                  alt="STEP hall indicators LSA127, LSE527 and LSA128"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-contain"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3 text-xs font-semibold text-navy">
                Hall indicators
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-card sm:mt-8">
              <div className="bg-white p-3">
                <img
                  src={SITE_MEDIA.elevatorCop}
                  alt="STEP car operating panels E112, LSE101 and CEE101"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-contain"
                />
              </div>
              <figcaption className="border-t border-border px-4 py-3 text-xs font-semibold text-navy">
                Car operating panels
              </figcaption>
            </figure>
          </div>

          <div>
            <SectionHeader
              eyebrow="STEP Comfort series"
              title="Landing & car fixtures"
              intro="Modern hall indicators and car operating panels with clear displays and a slim metal frame."
            />
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {FIXTURE_SPECS.map(([label, desc]) => (
                <div
                  key={label}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <dt className="text-sm font-semibold text-navy">{label}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {desc}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {liftDrives.length > 0 && (
        <section id="drives" className="container-site scroll-mt-28 py-12 sm:py-14 lg:scroll-mt-44 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              eyebrow="Fuji Electric"
              title="Drives for lifts"
              intro="Dedicated lift inverters for induction and PM motors, from our AC Drives range."
            />
            <Link
              to="/product-category/ac-drives"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              See all AC drives <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {liftDrives.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>
      )}

      <section className="border-y border-border bg-card py-12">
        <div className="container-site">
          <p className="eyebrow">Where it's used</p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {APPLICATIONS.map((app) => {
              const Icon = app.icon;
              return (
                <li
                  key={app.title}
                  className="flex items-center gap-3 rounded-lg bg-tech p-4"
                >
                  <Icon
                    className="h-6 w-6 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold">{app.title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="support" className="container-site scroll-mt-28 py-12 sm:py-14 lg:scroll-mt-44 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
          <img
            src={SITE_MEDIA.elevatorEngineer}
            alt="DICS service engineer checking an elevator controller"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lift lg:sticky lg:top-44"
          />
          <div>
            <SectionHeader
              eyebrow="How we work"
              title="Engineering support at every step"
              intro="Our team has supported automation and drives across India since 1996 — the same engineers help with your lift."
            />
            <ol className="mt-8 space-y-4">
              {SUPPORT_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-card"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary font-mono text-sm font-bold text-primary-foreground">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="flex items-center gap-2 text-base font-semibold">
                        <Icon className="h-4 w-4 text-primary" aria-hidden="true" />{' '}
                        {step.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">
                        {step.text}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-28 bg-tech py-12 sm:py-14 lg:scroll-mt-44 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeader
            eyebrow="FAQ"
            title="Common questions"
            intro="Can't find your answer? Call or email us and an engineer will help."
          />
          <div className="rounded-xl border border-border bg-card px-6 shadow-card">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={idx === FAQS.length - 1 ? '' : 'border-b border-border'}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between py-4 text-left text-base font-semibold text-navy transition-all"
                    >
                      {faq.q}
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div className="pb-4 pt-0 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy-gradient text-navy-foreground">
        <div className="container-site flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-navy-foreground">
              Talk to a lift engineer
            </p>
            <h2 className="mt-3 text-2xl font-bold text-navy-foreground md:text-4xl">
              Planning a new lift or upgrading an old one?
            </h2>
            <p className="mt-3 text-navy-muted">
              Send us the floors, load, motor and drive details — we'll reply with a matched
              package and quotation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/request-a-quote">Request a quote</Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <a href={`mailto:${SITE.email}`}>
                <Mail /> Email us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function SlidersIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="21" x2="14" y1="4" y2="4" />
      <line x1="10" x2="3" y1="4" y2="4" />
      <line x1="21" x2="12" y1="12" y2="12" />
      <line x1="8" x2="3" y1="12" y2="12" />
      <line x1="21" x2="16" y1="20" y2="20" />
      <line x1="12" x2="3" y1="20" y2="20" />
      <line x1="14" x2="14" y1="2" y2="6" />
      <line x1="8" x2="8" y1="10" y2="14" />
      <line x1="16" x2="16" y1="18" y2="22" />
    </svg>
  );
}
