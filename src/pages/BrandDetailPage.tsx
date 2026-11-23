import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { ContactCta, PageBanner, ProductCard } from '../components/Blocks';
import { BRANDS } from '../data/site';
import {
  ALL_PRODUCTS,
  getCategory,
  getCategoryPath,
  getCategoryTrail,
} from '../lib/catalog';
import NotFoundPage from './NotFoundPage';

export default function BrandDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const brand = BRANDS.find((b) => b.slug === slug);

  if (!brand) {
    return <NotFoundPage />;
  }

  const products = ALL_PRODUCTS.filter((p) => p.brand === brand.catalogName);
  const categoryCounts = new Map<string, number>();

  for (const p of products) {
    const cat = getCategory(p.categories[0] ?? '');
    if (cat) {
      const top = getCategoryTrail(cat)[0];
      if (top) {
        categoryCounts.set(top.slug, (categoryCounts.get(top.slug) ?? 0) + 1);
      }
    }
  }

  return (
    <>
      <PageBanner
        title={brand.name}
        eyebrow={`Manufacturer · ${brand.origin}`}
        intro={brand.intro}
        crumbs={[{ label: 'Partners', to: '/our-brands' }, { label: brand.name }]}
      />

      <section className="container-site py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {[...categoryCounts.entries()].map(([catSlug, count]) => {
              const cat = getCategory(catSlug);
              if (!cat) return null;
              return (
                <Link
                  key={catSlug}
                  to={`/product-category/${getCategoryPath(cat)}`}
                  className="rounded-full border border-border bg-card px-4 py-1.5 text-sm hover:border-primary hover:text-primary"
                >
                  {cat.name}{' '}
                  <span className="text-muted-foreground">({count})</span>
                </Link>
              );
            })}
          </div>
          <Button asChild variant="outline">
            <a href={brand.website} target="_blank" rel="noopener noreferrer">
              Official {brand.name} website <ExternalLink />
            </a>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>

        {products.length === 0 && (
          <p className="mt-8 text-muted-foreground">
            No {brand.name} products are listed online yet — please send us your
            requirement.
          </p>
        )}
      </section>

      <ContactCta />
    </>
  );
}
