import * as React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Package } from 'lucide-react';
import { Button } from './ui/Button';
import { BRANDS, type BrandPartner, DRIVE_SERIES_META } from '../data/site';
import {
  type Category,
  type Product,
  getCategory,
  getCategoryPath,
} from '../lib/catalog';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ crumbs }: { crumbs: BreadcrumbItem[] }) {
  const all: BreadcrumbItem[] = [{ label: 'Home', to: '/' }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-xs text-navy-muted">
        {all.map((c, idx) => (
          <li key={`${c.label}-${idx}`} className="flex items-center gap-1">
            {idx > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
            {c.to && idx < all.length - 1 ? (
              <Link to={c.to} className="hover:text-navy-foreground">
                {c.label}
              </Link>
            ) : (
              <span
                aria-current={idx === all.length - 1 ? 'page' : undefined}
                className="text-navy-foreground"
              >
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageBanner({
  title,
  intro,
  crumbs,
  eyebrow,
  image,
  imageAlt,
  imageFit = 'cover',
}: {
  title: string;
  intro?: React.ReactNode;
  crumbs: BreadcrumbItem[];
  eyebrow?: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
}) {
  const [imgFailed, setImgFailed] = React.useState(false);

  React.useEffect(() => {
    setImgFailed(false);
  }, [image]);

  const showImage = Boolean(image && !imgFailed);

  return (
    <section
      className={`relative isolate overflow-hidden text-navy-foreground ${
        showImage ? 'bg-navy' : 'bg-navy-gradient'
      }`}
    >
      <div className="bg-grid absolute inset-0 -z-20 opacity-40" aria-hidden="true" />
      {showImage && imageFit === 'contain' && (
        <div className="absolute inset-0 -z-20 bg-[#edf1f5]" aria-hidden="true" />
      )}
      {showImage && (
        <img
          src={image}
          alt={imageAlt ?? ''}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={
            imageFit === 'contain'
              ? 'pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full object-contain object-right py-2 pr-3 mix-blend-multiply sm:py-3 sm:pr-6 lg:pr-12'
              : 'pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center'
          }
        />
      )}
      {showImage && (
        <>
          <div className="bg-banner-fade absolute inset-0 -z-10" aria-hidden="true" />
          <div
            className="absolute inset-0 -z-10 bg-navy/75 md:hidden"
            aria-hidden="true"
          />
        </>
      )}
      <div className="container-site relative py-10 sm:py-12 lg:py-16">
        <Breadcrumbs crumbs={crumbs} />
        {eyebrow && (
          <p className="mt-5 font-mono text-xs tracking-[0.02em] text-navy-foreground sm:mt-6">
            {eyebrow}
          </p>
        )}
        <h1
          className={`mt-3 text-2xl font-bold text-navy-foreground sm:text-3xl md:text-5xl ${
            showImage ? 'max-w-2xl' : 'max-w-4xl'
          }`}
        >
          {title}
        </h1>
        {intro && (
          <div
            className={`mt-4 text-base leading-relaxed text-navy-muted md:text-lg ${
              showImage ? 'max-w-xl' : 'max-w-3xl'
            }`}
          >
            {intro}
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductImage({
  src,
  alt,
  className = '',
}: {
  src?: string | null;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`grid place-items-center bg-tech text-muted-foreground ${className}`}>
        <Package className="h-10 w-10" aria-hidden="true" />
        <span className="sr-only">Image not available</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
    />
  );
}

export function BrandName({
  name,
  size = 'sm',
}: {
  name: string | null;
  size?: 'sm' | 'md';
}) {
  const brand = BRANDS.find((b) => b.catalogName === name);
  return (
    <p
      className={`${
        size === 'md' ? 'text-sm' : 'text-xs'
      } font-semibold text-muted-foreground`}
    >
      {brand?.name ?? name ?? 'Manufacturer on request'}
    </p>
  );
}

export function BrandLogo({
  brand,
  loading = 'lazy',
}: {
  brand: BrandPartner;
  loading?: 'eager' | 'lazy';
}) {
  return (
    <img
      src={brand.logo}
      alt={`${brand.name} logo`}
      width={160}
      height={56}
      loading={loading}
      className="h-14 w-40 max-w-full object-contain"
    />
  );
}

export function ProductCard({ p }: { p: Product }) {
  const cat = getCategory(p.categories[0] ?? '');
  const meta = DRIVE_SERIES_META[p.slug];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lift">
      <Link to={`/product/${p.slug}`} className="block aspect-square bg-card p-5">
        <ProductImage
          src={p.images[0]}
          alt={`${p.brand ?? ''} ${p.name}`.trim()}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col border-t border-border p-4">
        <BrandName name={p.brand} />
        <h3 className="mt-2 text-base font-semibold leading-snug">
          <Link to={`/product/${p.slug}`} className="hover:text-primary">
            {p.name}
          </Link>
        </h3>
        {meta ? (
          <p className="mt-1 text-xs font-medium text-navy">{meta.type}</p>
        ) : (
          cat && <p className="mt-1 text-xs text-muted-foreground">{cat.name}</p>
        )}
        {meta?.ratings && (
          <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
            {meta.ratings.map((r) => (
              <li key={r} className="flex gap-1.5">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                {r}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
          <Link
            to={`/product/${p.slug}`}
            className="text-xs font-semibold text-navy hover:text-primary"
          >
            View details
          </Link>
          <Button asChild size="sm" variant="outline">
            <Link to={`/request-a-quote?product=${encodeURIComponent(p.slug)}`}>
              Request a quote
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

export function CategoryCard({
  c,
  image,
  brand,
  wide,
}: {
  c: Category;
  image?: string | null;
  brand?: string;
  wide?: boolean;
}) {
  const path = `/product-category/${getCategoryPath(c)}`;
  if (wide) {
    return (
      <Link
        to={path}
        className="group grid h-full overflow-hidden rounded-lg border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift sm:grid-cols-[2fr_3fr]"
      >
        <div className="aspect-[4/3] bg-card p-6 sm:aspect-auto sm:border-r sm:border-border">
          <ProductImage
            src={image ?? c.image}
            alt={c.name}
            className="h-full max-h-56 w-full transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col border-t border-border p-6 sm:border-t-0">
          {brand && <BrandName name={brand} size="md" />}
          <h3 className="mt-3 text-xl font-semibold group-hover:text-primary">
            {c.name}
          </h3>
          {c.description && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {c.description}
            </p>
          )}
          <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-semibold text-primary">
            Explore range{' '}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={path}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
    >
      <div className="aspect-[4/3] bg-card p-6">
        <ProductImage
          src={image ?? c.image}
          alt={c.name}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-border p-5">
        <h3 className="text-lg font-semibold group-hover:text-primary">{c.name}</h3>
        {c.description && (
          <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
            {c.description}
          </p>
        )}
        <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
          Explore range{' '}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  center,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold md:text-4xl">{title}</h2>
      {intro && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {intro}
        </p>
      )}
    </div>
  );
}

export function ContactCta() {
  return (
    <section className="bg-navy-gradient text-navy-foreground">
      <div className="container-site flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.02em] text-navy-foreground">
            Talk to an engineer
          </p>
          <h2 className="mt-3 text-2xl font-bold text-navy-foreground md:text-4xl">
            Planning an automation upgrade or need a specific part?
          </h2>
          <p className="mt-3 text-navy-muted">
            Share your application, model numbers or drawings and our team will respond
            with product information or a quotation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="hero" size="xl">
            <Link to="/request-a-quote">Request a quote</Link>
          </Button>
          <Button asChild variant="heroOutline" size="xl">
            <Link to="/contact-us">Contact our offices</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function CountUp({ value }: { value: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(value);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          setCurrent(Math.round(value * (1 - (1 - p) ** 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return <span ref={ref}>{current}</span>;
}
