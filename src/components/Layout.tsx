import * as React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { Button } from './ui/Button';
import { BrandLogo } from './Blocks';
import {
  BRANDS,
  EVENTS,
  MEGA_MENU_DESCRIPTIONS,
  MEGA_MENU_GROUPS,
  SERVICES,
  SITE,
  SITE_MEDIA,
} from '../data/site';
import {
  ALL_PRODUCTS,
  getCategory,
  getCategoryChildren,
  getCategoryPath,
  TOP_CATEGORIES,
} from '../lib/catalog';

function SocialIconGlyph({ name, className }: { name: string; className: string }) {
  switch (name) {
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81M10 15V9l5.2 3z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

const SOCIAL_BADGE_MAP: Record<string, string> = {
  LinkedIn: 'bg-social-linkedin',
  Facebook: 'bg-social-facebook',
  Instagram: 'bg-social-instagram',
  YouTube: 'bg-social-youtube',
  X: 'bg-social-x ring-1 ring-navy-foreground/30',
};

function SocialBadge({ name, size = 'sm' }: { name: string; size?: 'sm' | 'md' }) {
  const badge = SOCIAL_BADGE_MAP[name] ?? SOCIAL_BADGE_MAP.X;
  const wrapCls = size === 'md' ? 'h-9 w-9' : 'h-7 w-7';
  const iconCls = size === 'md' ? 'h-[1.1rem] w-[1.1rem]' : 'h-3.5 w-3.5';
  return (
    <span
      className={`grid ${wrapCls} place-items-center rounded-full text-navy-foreground shadow-sm ${badge}`}
    >
      <SocialIconGlyph name={name} className={iconCls} />
    </span>
  );
}

function MegaMenuCategoryItem({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: () => void;
}) {
  const cat = getCategory(slug);
  if (!cat) return null;
  const children = getCategoryChildren(cat);
  const previewChildren = (
    slug === 'motion-controller'
      ? children.filter((c) =>
          ['fuji-electric-servo-system', 'omron-servomotors-servo-drivers'].includes(c.slug)
        )
      : children
  ).slice(0, 4);

  return (
    <li>
      <Link
        to={`/product-category/${getCategoryPath(cat)}`}
        onClick={onNavigate}
        className="group flex items-start gap-3 rounded-md p-2 hover:bg-tech"
      >
        {cat.image && (
          <img
            src={cat.image}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-11 w-11 shrink-0 rounded border border-border bg-card object-contain p-0.5"
          />
        )}
        <span>
          <span className="block text-sm font-semibold text-navy group-hover:text-primary">
            {cat.name}
          </span>
          <span className="block text-xs text-muted-foreground">
            {MEGA_MENU_DESCRIPTIONS[slug] ??
              (previewChildren.map((c) => c.name).join(' · ') || `${cat.count} products`)}
          </span>
        </span>
      </Link>
    </li>
  );
}

function MegaMenuElevatorsItem({ onNavigate }: { onNavigate: () => void }) {
  return (
    <li>
      <Link
        to="/elevators"
        onClick={onNavigate}
        className="group flex items-start gap-3 rounded-md p-2 hover:bg-tech"
      >
        <img
          src={SITE_MEDIA.elevatorLobby}
          alt=""
          loading="lazy"
          className="h-11 w-11 shrink-0 rounded border border-border bg-card object-cover"
        />
        <span>
          <span className="block text-sm font-semibold text-navy group-hover:text-primary">
            Elevators
          </span>
          <span className="block text-xs text-muted-foreground">
            Integration solutions for elevators
          </span>
        </span>
      </Link>
    </li>
  );
}

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const [openSection, setOpenSection] = React.useState<string | null>(null);
  const toggle = (key: string) => setOpenSection(openSection === key ? null : key);
  const rowClass =
    'flex w-full items-center justify-between border-b border-border px-5 py-4 text-left font-medium text-navy';

  return (
    <nav aria-label="Mobile" className="pb-8">
      <Link to="/" onClick={onNavigate} className={rowClass}>
        Home
      </Link>
      <Link to="/about-us" onClick={onNavigate} className={rowClass}>
        About Us
      </Link>

      <button
        type="button"
        className={rowClass}
        aria-expanded={openSection === 'p'}
        onClick={() => toggle('p')}
      >
        Products <ChevronDown className={`h-4 w-4 transition-transform ${openSection === 'p' ? 'rotate-180' : ''}`} />
      </button>
      {openSection === 'p' && (
        <ul className="bg-tech px-5 py-2">
          <li>
            <Link
              to="/products"
              onClick={onNavigate}
              className="block py-2 text-sm font-semibold text-primary"
            >
              All products
            </Link>
          </li>
          {MEGA_MENU_GROUPS.flatMap((g) => g.slugs).map((slug) => {
            const cat = getCategory(slug);
            if (!cat) return null;
            return (
              <li key={slug}>
                <Link
                  to={`/product-category/${getCategoryPath(cat)}`}
                  onClick={onNavigate}
                  className="block py-2 text-sm"
                >
                  {cat.name}
                </Link>
              </li>
            );
          })}
          <li>
            <Link to="/elevators" onClick={onNavigate} className="block py-2 text-sm">
              Elevators
            </Link>
          </li>
        </ul>
      )}

      <button
        type="button"
        className={rowClass}
        aria-expanded={openSection === 's'}
        onClick={() => toggle('s')}
      >
        Services <ChevronDown className={`h-4 w-4 transition-transform ${openSection === 's' ? 'rotate-180' : ''}`} />
      </button>
      {openSection === 's' && (
        <ul className="bg-tech px-5 py-2">
          <li>
            <Link
              to="/services"
              onClick={onNavigate}
              className="block py-2 text-sm font-semibold text-primary"
            >
              All services
            </Link>
          </li>
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                onClick={onNavigate}
                className="block py-2 text-sm"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link to="/industries" onClick={onNavigate} className={rowClass}>
        Industries
      </Link>

      <div className="flex items-center border-b border-border">
        <Link
          to="/events"
          onClick={onNavigate}
          className="flex-1 px-5 py-4 font-medium text-navy"
        >
          News &amp; Events
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="mr-4"
          aria-label="Open News & Events menu"
          aria-expanded={openSection === 'e'}
          onClick={() => toggle('e')}
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${openSection === 'e' ? 'rotate-180' : ''}`} />
        </Button>
      </div>
      {openSection === 'e' && (
        <ul className="bg-tech px-5 py-2">
          <li>
            <Link
              to="/events"
              onClick={onNavigate}
              className="block py-2 text-sm font-semibold text-primary"
            >
              Our Journey
            </Link>
          </li>
          {EVENTS.map((ev) => (
            <li key={ev.slug}>
              <Link
                to={`/events/${ev.slug}`}
                onClick={onNavigate}
                className="block py-2 text-sm"
              >
                {ev.title}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        className={rowClass}
        aria-expanded={openSection === 'b'}
        onClick={() => toggle('b')}
      >
        Partners <ChevronDown className={`h-4 w-4 transition-transform ${openSection === 'b' ? 'rotate-180' : ''}`} />
      </button>
      {openSection === 'b' && (
        <ul className="grid grid-cols-2 gap-3 bg-tech px-5 py-3">
          <li className="col-span-2">
            <Link
              to="/our-brands"
              onClick={onNavigate}
              className="block py-2 text-sm font-semibold text-primary"
            >
              Our Technology Partners
            </Link>
          </li>
          {BRANDS.map((brand) => (
            <li key={brand.slug}>
              <Link
                to={`/our-brands/${brand.slug}`}
                onClick={onNavigate}
                className="flex h-24 items-center justify-center rounded-md border border-border bg-card p-3"
              >
                <BrandLogo brand={brand} loading="eager" />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link to="/careers" onClick={onNavigate} className={rowClass}>
        Careers
      </Link>
      <Link to="/contact-us" onClick={onNavigate} className={rowClass}>
        Contact Us
      </Link>

      <div className="grid gap-3 p-5">
        <Button asChild size="lg">
          <Link to="/request-a-quote" onClick={onNavigate}>
            Send an enquiry
          </Link>
        </Button>
        <a href={SITE.phones[0].href} className="flex items-center gap-2 text-sm text-navy">
          <Phone className="h-4 w-4 shrink-0 text-primary" /> {SITE.phones[0].label}
        </a>
        <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 break-all text-sm text-navy">
          <Mail className="h-4 w-4 shrink-0 text-primary" /> {SITE.email}
        </a>
      </div>
    </nav>
  );
}

export function SiteHeader() {
  const [activeMenu, setActiveMenu] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { pathname } = useLocation();
  const navBarRef = React.useRef<HTMLDivElement>(null);

  const closeMenu = () => setActiveMenu(null);

  React.useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (navBarRef.current && !navBarRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  const dropdownTrigger = (key: string, label: string) => (
    <button
      type="button"
      aria-expanded={activeMenu === key}
      aria-haspopup="true"
      onClick={() => setActiveMenu(activeMenu === key ? null : key)}
      onMouseEnter={() => setActiveMenu(key)}
      className="flex h-14 items-center gap-1 px-3 text-sm font-medium text-navy-foreground/90 hover:bg-navy-foreground/10 hover:text-navy-foreground aria-expanded:bg-navy-foreground/10 aria-expanded:text-navy-foreground"
    >
      {label}{' '}
      <ChevronDown
        className={`h-3.5 w-3.5 transition-transform ${
          activeMenu === key ? 'rotate-180' : ''
        }`}
        aria-hidden="true"
      />
    </button>
  );

  const navLinkItem = (to: string, label: string) => (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `flex h-14 items-center border-b-2 px-3 text-sm font-medium transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground ${
          isActive
            ? 'border-brand bg-navy-foreground/15 font-semibold text-navy-foreground'
            : 'border-transparent text-navy-foreground/90'
        }`
      }
    >
      {label}
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-navy-deep text-navy-muted md:block">
        <div className="container-site flex h-9 items-center justify-between text-xs">
          <p>
            Digital Instruments &amp; Control Systems Since {SITE.founded}
          </p>
          <ul className="flex items-center gap-4">
            {SITE.socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="flex items-center justify-center transition-transform hover:-translate-y-0.5"
                >
                  <SocialBadge name={s.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-b border-border bg-card">
        <div className="container-site flex h-16 items-center justify-between gap-4 sm:h-[4.25rem] sm:gap-6">
          <Link to="/" aria-label="DICS — home" className="shrink-0">
            <img
              src={SITE_MEDIA.logoMark}
              alt="DICS — Digital Instruments & Control Systems"
              width={474}
              height={140}
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            <a
              href={SITE.phones[0].href}
              className="group flex items-center gap-2.5 text-sm font-semibold text-navy hover:text-primary"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-tech text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Phone className="h-4 w-4" aria-label="Phone" />
              </span>
              {SITE.phones[0].label}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="group flex items-center gap-2.5 text-sm font-semibold text-navy hover:text-primary"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-tech text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Mail className="h-4 w-4" aria-label="Email" />
              </span>
              {SITE.email}
            </a>
            <a
              href={SITE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2.5 text-sm font-semibold text-navy hover:text-primary xl:flex"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-tech text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <MapPin className="h-4 w-4" aria-label="Location" />
              </span>
              Peenya, Bangalore
            </a>
          </div>

          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu />
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-foreground/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="h-full w-[88vw] max-w-sm overflow-y-auto bg-card shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border p-5">
              <span className="font-display text-base font-semibold text-navy">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-md p-1.5 text-muted-foreground hover:bg-tech hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <MobileMenu onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div
        ref={navBarRef}
        className="relative hidden bg-navy lg:block"
        onMouseLeave={closeMenu}
      >
        <div className="container-site flex items-center justify-between">
          <nav aria-label="Main" className="flex items-center">
            {navLinkItem('/', 'Home')}
            {navLinkItem('/about-us', 'About Us')}
            {dropdownTrigger('products', 'Products')}
            {dropdownTrigger('services', 'Services')}
            {navLinkItem('/industries', 'Industries')}
            <div className="flex items-center" onMouseEnter={() => setActiveMenu('events')}>
              <Link
                to="/events"
                className="flex h-14 items-center pl-3 text-sm font-medium text-navy-foreground"
              >
                News &amp; Events
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-7 text-navy-foreground hover:bg-navy-foreground/10"
                aria-label="Open News & Events menu"
                aria-expanded={activeMenu === 'events'}
                onClick={() =>
                  setActiveMenu(activeMenu === 'events' ? null : 'events')
                }
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    activeMenu === 'events' ? 'rotate-180' : ''
                  }`}
                />
              </Button>
            </div>
            {dropdownTrigger('brands', 'Partners')}
            {navLinkItem('/careers', 'Careers')}
            {navLinkItem('/contact-us', 'Contact Us')}
          </nav>

          <Button
            asChild
            variant="hero"
            size="sm"
            className="h-9 px-5"
          >
            <Link to="/request-a-quote">Enquiry</Link>
          </Button>
        </div>

        {activeMenu && (
          <div className="absolute inset-x-0 top-full border-b border-border bg-card shadow-lift">
            <div className="container-site py-8">
              {activeMenu === 'events' && (
                <ul className="grid gap-2">
                  <li>
                    <Link
                      to="/events"
                      onClick={closeMenu}
                      className="block rounded-md p-3 font-semibold text-primary hover:bg-tech"
                    >
                      Our Journey
                    </Link>
                  </li>
                  {EVENTS.map((ev) => (
                    <li key={ev.slug}>
                      <Link
                        to={`/events/${ev.slug}`}
                        onClick={closeMenu}
                        className="block rounded-md p-3 text-sm font-medium text-foreground hover:bg-tech"
                      >
                        {ev.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {activeMenu === 'products' && (
                <div className="grid grid-cols-[1fr_1fr_1fr_16rem] gap-8">
                  {MEGA_MENU_GROUPS.map((group) => (
                    <div key={group.title}>
                      <p className="eyebrow mb-3">{group.title}</p>
                      <ul className="grid gap-1">
                        {group.slugs.map((slug) => (
                          <MegaMenuCategoryItem
                            key={slug}
                            slug={slug}
                            onNavigate={closeMenu}
                          />
                        ))}
                        {group.title === 'Drives & Power' && (
                          <MegaMenuElevatorsItem onNavigate={closeMenu} />
                        )}
                      </ul>
                    </div>
                  ))}
                  <div className="rounded-lg bg-navy-gradient p-6 text-navy-foreground">
                    <p className="font-display text-lg font-semibold">
                      {ALL_PRODUCTS.length} catalogued products
                    </p>
                    <p className="mt-2 text-sm text-navy-muted">
                      Search by model, series or manufacturer across the full catalogue.
                    </p>
                    <Link
                      to="/products"
                      onClick={closeMenu}
                      className="mt-5 inline-block text-sm font-semibold text-navy-foreground underline-offset-4 hover:underline"
                    >
                      Browse all products →
                    </Link>
                  </div>
                </div>
              )}

              {activeMenu === 'services' && (
                <div className="grid grid-cols-[1fr_16rem] gap-8">
                  <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
                    {SERVICES.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          onClick={closeMenu}
                          className="group block rounded-md p-3 hover:bg-tech"
                        >
                          <span className="block text-sm font-semibold text-navy group-hover:text-primary">
                            {s.title}
                          </span>
                          <span className="block text-xs text-muted-foreground">
                            {s.short}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-lg bg-tech p-6">
                    <p className="font-display text-lg font-semibold text-navy">
                      Engineering support
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Programming, commissioning, retrofits and lifecycle service.
                    </p>
                    <Link
                      to="/services"
                      onClick={closeMenu}
                      className="mt-5 inline-block text-sm font-semibold text-primary hover:underline"
                    >
                      All services →
                    </Link>
                  </div>
                </div>
              )}

              {activeMenu === 'brands' && (
                <div>
                  <p className="mb-4 font-display text-lg font-semibold text-navy">
                    Our Technology Partners
                  </p>
                  <ul className="grid grid-cols-5 gap-3">
                    {BRANDS.map((brand) => (
                      <li key={brand.slug}>
                        <Link
                          to={`/our-brands/${brand.slug}`}
                          onClick={closeMenu}
                          className="group flex h-20 items-center justify-center rounded-md border border-border p-3 hover:border-primary hover:shadow-card"
                        >
                          <BrandLogo brand={brand} loading="eager" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/our-brands"
                    onClick={closeMenu}
                    className="mt-5 inline-block text-sm font-semibold text-primary hover:underline"
                  >
                    View all technology partners →
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-navy-muted">
      <div className="container-site grid gap-8 py-12 sm:gap-10 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-md bg-card p-3">
            <img
              src={SITE_MEDIA.logoFull}
              alt="DICS — Digital Instruments & Control Systems"
              width={488}
              height={248}
              loading="lazy"
              className="h-12 w-auto"
            />
          </div>
          <h2 className="mt-5 max-w-sm text-base font-semibold text-navy-foreground">
            Digital Instruments &amp; Control Systems
          </h2>
          <ul className="mt-6 grid gap-3 text-sm">
            <li className="flex gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-navy-foreground"
                aria-hidden="true"
              />
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-navy-foreground"
              >
                {SITE.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-navy-foreground"
                aria-hidden="true"
              />
              <span>
                {SITE.phones.map((p, i) => (
                  <React.Fragment key={p.href}>
                    {i > 0 && ', '}
                    <a href={p.href} className="hover:text-navy-foreground">
                      {p.label}
                    </a>
                  </React.Fragment>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-navy-foreground"
                aria-hidden="true"
              />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-navy-foreground">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-normal text-navy-foreground">
            Products
          </h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {TOP_CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  to={`/product-category/${getCategoryPath(c)}`}
                  className="hover:text-navy-foreground"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-normal text-navy-foreground">
            Services
          </h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="hover:text-navy-foreground">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-normal text-navy-foreground">
            Partners
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {BRANDS.map((b) => (
              <li key={b.slug}>
                <Link
                  to={`/our-brands/${b.slug}`}
                  className="hover:text-navy-foreground"
                >
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 text-sm font-semibold tracking-normal text-navy-foreground">
            Company
          </h2>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>
              <Link to="/about-us" className="hover:text-navy-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-navy-foreground">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/industries" className="hover:text-navy-foreground">
                Industries
              </Link>
            </li>
            <li>
              <Link to="/contact-us" className="hover:text-navy-foreground">
                Contact &amp; Offices
              </Link>
            </li>
            <li>
              <Link to="/request-a-quote" className="hover:text-navy-foreground">
                Request a Quote
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Digital Instruments &amp; Control Systems. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {SITE.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                title={s.name}
                className="transition-transform hover:-translate-y-0.5"
              >
                <SocialBadge name={s.name} size="md" />
              </a>
            ))}
            <Link to="/privacy-policy" className="hover:text-navy-foreground">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloatingButton() {
  const href = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappText
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DICS Global on WhatsApp"
      className="fixed bottom-4 right-4 z-[100] flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-2.5 text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#20BA5A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300 sm:bottom-5 sm:right-5 sm:px-4 sm:py-3"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 sm:h-6 sm:w-6"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
      </svg>
      <span className="text-xs font-semibold sm:text-sm">Chat with us</span>
    </a>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="overflow-x-clip">
        {children}
      </main>
      <SiteFooter />
      <WhatsAppFloatingButton />
    </>
  );
}
