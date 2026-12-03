import * as React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Cpu,
  Headphones,
  MapPin,
  Search,
  SlidersHorizontal,
  Wrench,
  X,
} from 'lucide-react';
import { Input } from '../components/ui/FormPrimitives';
import {
  CategoryCard,
  ContactCta,
  PageBanner,
  ProductCard,
} from '../components/Blocks';
import {
  DRIVE_APPLICATIONS,
  DRIVE_FAMILIES,
  DRIVE_SERIES_META,
  DRIVE_SUPPORT_PILLARS,
  SITE_MEDIA,
} from '../data/site';
import {
  type Category,
  type Product,
  getCategory,
  getCategoryChildren,
  getCategoryDisplayName,
  getCategoryPath,
  getCategoryProducts,
  getCategoryTrail,
  getProduct,
} from '../lib/catalog';
import NotFoundPage from './NotFoundPage';

const LEVEL_LABELS: Record<number, string> = {
  1: 'Simple',
  2: 'Compact',
  3: 'Standard',
  4: 'High function',
  5: 'High performance',
};

const SUPPORT_ICONS = [SlidersHorizontal, Cpu, Wrench, MapPin, Headphones];

const seriesName = (slug: string) => getProduct(slug)?.name ?? slug;

const FAMILY_MEDIA: Record<string, { src: string; alt: string }> = {
  general: {
    src: '/assets/site/frenic-ace-clear.jpg',
    alt: 'Fuji Electric FRENIC-Ace general-purpose AC drive',
  },
  'fan-pump': {
    src: '/assets/site/frenic-hvac-aqua-clear.jpg',
    alt: 'Fuji Electric FRENIC-HVAC and AQUA fan and pump AC drive',
  },
  lift: {
    src: '/assets/site/frenic-lift-clear.jpg',
    alt: 'Fuji Electric FRENIC-Lift dedicated elevator inverter',
  },
};

function MatrixDriveChip({ slug }: { slug: string }) {
  const product = getProduct(slug);
  if (!product) return null;
  return (
    <Link
      to={`/product/${slug}`}
      className="block rounded-md border border-border bg-card px-3 py-2 text-sm transition-colors hover:border-primary"
    >
      <span className="block font-semibold text-navy">{product.name}</span>
      <span className="block text-xs text-muted-foreground">
        {product.brand === 'OMRON' ? 'OMRON' : 'Fuji Electric'}
      </span>
    </Link>
  );
}

function DrivesOverviewSection() {
  const generalEntries = Object.entries(DRIVE_SERIES_META).filter(
    ([, meta]) => meta.family === 'general'
  );

  return (
    <section className="bg-tech py-14">
      <div className="container-site">
        <p className="eyebrow">Drive families</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold md:text-4xl">
          Low-voltage AC drives for every machine
        </h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          Inverters from Fuji Electric and OMRON covering V/f, sensorless vector and
          closed-loop control from 0.1 kW to 710 kW — selected, supplied and supported by
          DICS engineers.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {DRIVE_FAMILIES.map((fam) => {
            const seriesSlugs = Object.entries(DRIVE_SERIES_META)
              .filter(([, meta]) => meta.family === fam.key)
              .map(([slug]) => slug);
            const media = FAMILY_MEDIA[fam.key];
            return (
              <div
                key={fam.key}
                className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-card"
              >
                {media && (
                  <div className="mb-4 aspect-[16/10] overflow-hidden rounded-md border border-border bg-background p-2">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
                <h3 className="text-lg font-semibold">{fam.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{fam.text}</p>
                <p className="mt-4 font-mono text-xs font-semibold text-primary">
                  {seriesSlugs.length} series
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {seriesSlugs.map(seriesName).join(' · ')}
                </p>
              </div>
            );
          })}
        </div>

        <h3 className="mt-12 text-xl font-semibold">
          General-purpose inverters: from simple to high performance
        </h3>
        <p className="mt-1 text-xs text-muted-foreground sm:hidden">
          Swipe horizontally to compare all 5 levels →
        </p>
        <div className="-mx-5 mt-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-5 sm:px-0">
          <div className="grid min-w-[760px] grid-cols-5 gap-3">
            {[1, 2, 3, 4, 5].map((level) => (
              <div key={level} className="flex flex-col">
                <div
                  className="rounded-t-md bg-primary px-3 py-2 text-primary-foreground"
                  style={{ opacity: 0.62 + level * 0.095 }}
                >
                  <span className="block text-xs">Level {level}</span>
                  <span className="block text-sm font-semibold">
                    {LEVEL_LABELS[level]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 rounded-b-md border border-t-0 border-border bg-background p-2">
                  {generalEntries
                    .filter(([, meta]) => meta.level === level)
                    .map(([slug]) => (
                      <MatrixDriveChip key={slug} slug={slug} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DrivesSelectionSection() {
  return (
    <section className="py-14">
      <div className="container-site grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="eyebrow">Selection guide</p>
          <h2 className="mt-3 text-2xl font-bold md:text-3xl">
            Choose by application
          </h2>
          <div className="mt-6 divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
            {DRIVE_APPLICATIONS.map((app) => (
              <div
                key={app.title}
                className="grid gap-3 p-4 sm:grid-cols-[1fr_1.4fr] sm:p-5"
              >
                <div>
                  <h3 className="font-semibold">{app.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{app.examples}</p>
                </div>
                <div className="flex flex-wrap content-start gap-2">
                  {app.series.map((slug) => (
                    <Link
                      key={slug}
                      to={`/product/${slug}`}
                      className="rounded-full border border-border px-3 py-1 text-xs font-medium text-navy transition-colors hover:border-primary hover:text-primary"
                    >
                      {seriesName(slug)}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">Why buy from DICS</p>
          <h2 className="mt-3 text-2xl font-bold md:text-3xl">How we support you</h2>
          <div className="mt-6 overflow-hidden rounded-lg border border-border bg-card shadow-card">
            <img
              src="/assets/site/drives-motion.jpg"
              alt="Industrial AC drives installed inside a control cabinet"
              loading="lazy"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="mt-4 space-y-4">
            {DRIVE_SUPPORT_PILLARS.map((pillar, idx) => {
              const Icon = SUPPORT_ICONS[idx] ?? CheckCircle2;
              return (
                <div
                  key={pillar.title}
                  className="flex gap-4 rounded-lg border border-border bg-card p-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-tech text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{pillar.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{pillar.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryProductList({ title, list }: { title: string; list: Product[] }) {
  const [query, setQuery] = React.useState('');
  const [selectedBrand, setSelectedBrand] = React.useState<string | null>(null);

  const availableBrands = React.useMemo(
    () =>
      Array.from(
        new Set(list.map((p) => p.brand).filter((b): b is string => Boolean(b)))
      ).sort(),
    [list]
  );

  const filtered = React.useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return list.filter((p) => {
      if (selectedBrand && p.brand !== selectedBrand) return false;
      if (terms.length === 0) return true;
      const meta = DRIVE_SERIES_META[p.slug];
      const hay = `${p.name} ${p.brand ?? ''} ${p.summary ?? ''} ${meta?.type ?? ''} ${(
        meta?.ratings ?? []
      ).join(' ')} ${p.slug.replace(/-/g, ' ')}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [list, query, selectedBrand]);

  return (
    <section className="container-site pb-12 pt-8 sm:pb-16 sm:pt-4">
      <div className="flex flex-col gap-4 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Products in {title}</h2>
        </div>
        <div className="relative w-full md:w-80">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search within this range"
            aria-label={`Search within ${title}`}
            className="pl-9 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {availableBrands.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by brand">
          {[null, ...availableBrands].map((b) => (
            <button
              key={b ?? 'all'}
              type="button"
              onClick={() => setSelectedBrand(b)}
              aria-pressed={selectedBrand === b}
              className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-navy transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {b ?? 'All brands'}
            </button>
          ))}
        </div>
      )}

      {list.length === 0 ? (
        <p className="mt-8 text-muted-foreground">
          No products are listed here yet.{' '}
          <Link to="/request-a-quote" className="text-primary hover:underline">
            Send your requirement
          </Link>{' '}
          and our team will help.
        </p>
      ) : filtered.length === 0 ? (
        <p className="mt-8 text-muted-foreground">
          No products match “{query}”.{' '}
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedBrand(null);
            }}
            className="font-semibold text-primary hover:underline"
          >
            Show all
          </button>{' '}
          or{' '}
          <Link to="/request-a-quote" className="font-semibold text-primary hover:underline">
            send us your requirement
          </Link>
          .
        </p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      )}
    </section>
  );
}

function getSingleBrandForCategory(cat: Category): string | undefined {
  const brands = new Set(
    getCategoryProducts(cat)
      .map((p) => p.brand)
      .filter((b): b is string => Boolean(b))
  );
  return brands.size === 1 ? [...brands][0] : undefined;
}

function getCategoryBannerMedia(
  cat: Category,
  fallbackImage?: string
): { src?: string; fit: 'cover' | 'contain'; alt: string } {
  const displayName = getCategoryDisplayName(cat);
  if (cat.slug === 'ac-drives' || cat.slug === 'variable-frequency-drives') {
    return {
      src: SITE_MEDIA.fujiInverterRange,
      fit: 'contain',
      alt: 'Complete Fuji Electric low-voltage AC drives and inverter lineup',
    };
  }
  if (cat.slug === 'fuji-drives-inverters') {
    return {
      src: '/assets/site/frenic-ace-clear.jpg',
      fit: 'contain',
      alt: 'Fuji Electric FRENIC AC drives range',
    };
  }
  if (cat.slug === 'omron-drives-inverters') {
    return {
      src: '/assets/site/omron-3g3rx2-clear.jpg',
      fit: 'contain',
      alt: 'OMRON 3G3RX2 and 3G3MX2 AC drives range',
    };
  }
  if (
    ['automation-systems', 'plc', 'fuji', 'omron', 'crouzet-programmable-relays'].includes(
      cat.slug
    )
  ) {
    return {
      src: '/assets/site/automation-control.jpg',
      fit: 'cover',
      alt: `${displayName} PLC and control hardware`,
    };
  }
  if (
    ['hmi-ipc', 'proface', 'fuji-hmi-ipc', 'omron-hmi-ipc', 'autonics-hmi-ipc', 'scada'].includes(
      cat.slug
    )
  ) {
    return {
      src: '/assets/site/plc-hmi-scada.jpg',
      fit: 'cover',
      alt: `${displayName} operator interface and visualisation`,
    };
  }
  if (
    ['robotics', 'collaborative-robots', 'industrial-robots', 'scara-robots', 'omron-robotics'].includes(
      cat.slug
    )
  ) {
    return {
      src: '/assets/site/industry-1.jpg',
      fit: 'cover',
      alt: `${displayName} industrial robotics automation`,
    };
  }
  return {
    src: cat.image ?? fallbackImage,
    fit: 'contain',
    alt: `${displayName} product range`,
  };
}

export default function ProductCategoryPage() {
  const { '*': splat = '' } = useParams<{ '*': string }>();
  const parts = splat.split('/').filter(Boolean);
  const lastSlug = parts[parts.length - 1] ?? '';
  const cat = getCategory(lastSlug);

  if (!cat) {
    return <NotFoundPage />;
  }

  const trail = getCategoryTrail(cat);
  const children = getCategoryChildren(cat);
  const products = getCategoryProducts(cat);
  const isAcDrives = cat.slug === 'ac-drives';
  const isVfdRange = [
    'ac-drives',
    'variable-frequency-drives',
    'fuji-drives-inverters',
    'omron-drives-inverters',
  ].includes(cat.slug);
  const displayName = getCategoryDisplayName(cat);
  const banner = getCategoryBannerMedia(cat, products[0]?.images[0]);

  return (
    <>
      <PageBanner
        title={displayName}
        eyebrow={isVfdRange ? 'Variable Frequency Drives · Fuji Electric & OMRON' : undefined}
        intro={cat.description || undefined}
        image={banner.src}
        imageAlt={banner.alt}
        imageFit={banner.fit}
        crumbs={[
          { label: 'Products', to: '/products' },
          ...trail.map((c) => ({
            label: c.name,
            to: `/product-category/${getCategoryPath(c)}`,
          })),
        ]}
      />

      {children.length > 0 && (
        <section className="container-site py-12">
          <h2 className="text-2xl font-bold">
            {isAcDrives ? 'Shop by brand' : 'Subcategories'}
          </h2>
          {children.length <= 2 ? (
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {children.map((child) => (
                <CategoryCard
                  key={child.slug}
                  wide
                  c={{ ...child, name: getCategoryDisplayName(child) }}
                  brand={getSingleBrandForCategory(child)}
                  image={child.image ?? getCategoryProducts(child)[0]?.images[0]}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {children.map((child) => (
                <CategoryCard
                  key={child.slug}
                  c={{ ...child, name: getCategoryDisplayName(child) }}
                  image={child.image ?? getCategoryProducts(child)[0]?.images[0]}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {isAcDrives && <DrivesOverviewSection />}

      <CategoryProductList key={cat.slug} title={displayName} list={products} />

      {isAcDrives && <DrivesSelectionSection />}

      <ContactCta />
    </>
  );
}
