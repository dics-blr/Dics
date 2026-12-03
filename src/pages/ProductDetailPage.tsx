import * as React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Phone } from 'lucide-react';
import {
  BrandName,
  Breadcrumbs,
  ProductCard,
  ProductImage,
} from '../components/Blocks';
import { EnquiryForm } from '../components/EnquiryForm';
import { BRANDS, DRIVE_SERIES_META, SITE } from '../data/site';
import {
  getCategory,
  getCategoryDisplayName,
  getCategoryPath,
  getCategoryTrail,
  getProduct,
  getRelatedProducts,
} from '../lib/catalog';
import NotFoundPage from './NotFoundPage';

export default function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const product = getProduct(slug);
  const [activeImage, setActiveImage] = React.useState(0);

  React.useEffect(() => {
    setActiveImage(0);
  }, [slug]);

  if (!product) {
    return <NotFoundPage />;
  }

  const primaryCat = getCategory(product.categories[0] ?? '');
  const trail = primaryCat ? getCategoryTrail(primaryCat) : [];
  const related = getRelatedProducts(product, 4);
  const brand = BRANDS.find((b) => b.catalogName === product.brand);
  const fullName = `${product.brand ?? ''} ${product.name}`.trim();
  const driveMeta = DRIVE_SERIES_META[product.slug];

  return (
    <>
      <div className="border-b border-border bg-navy">
        <div className="container-site py-4">
          <Breadcrumbs
            crumbs={[
              { label: 'Products', to: '/products' },
              ...trail.map((c) => ({
                label: c.name,
                to: `/product-category/${getCategoryPath(c)}`,
              })),
              { label: product.name },
            ]}
          />
        </div>
      </div>

      <section className="container-site grid gap-10 py-10 sm:py-12 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <div className="aspect-square rounded-lg border border-border bg-card p-5 sm:p-8">
            <ProductImage
              src={product.images[activeImage]}
              alt={fullName}
              className="h-full w-full"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Show image ${idx + 1}`}
                  aria-pressed={activeImage === idx}
                  className="h-20 w-20 shrink-0 rounded-md border border-border bg-card p-1.5 aria-pressed:border-primary"
                >
                  <img
                    src={imgUrl}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <BrandName name={product.brand} size="md" />
          <h1 className="mt-2 break-words text-2xl font-bold sm:text-3xl md:text-4xl">
            {product.name}
          </h1>

          <dl className="mt-6 grid grid-cols-1 gap-x-4 gap-y-1 border-y border-border py-5 text-sm sm:grid-cols-[9rem_1fr] sm:gap-y-3">
            <dt className="text-muted-foreground">Manufacturer</dt>
            <dd className="mb-2 font-medium text-navy sm:mb-0">
              {brand ? (
                <Link to={`/our-brands/${brand.slug}`} className="hover:text-primary">
                  {product.brand}
                </Link>
              ) : (
                product.brand ?? '—'
              )}
            </dd>

            <dt className="text-muted-foreground">Model / series</dt>
            <dd className="mb-2 break-words font-medium text-navy sm:mb-0">{product.name}</dd>

            {driveMeta && (
              <>
                <dt className="text-muted-foreground">Type</dt>
                <dd className="mb-2 font-medium text-navy sm:mb-0">{driveMeta.type}</dd>
              </>
            )}

            {driveMeta?.ratings && (
              <>
                <dt className="text-muted-foreground">Ratings</dt>
                <dd className="mb-2 font-medium text-navy sm:mb-0">
                  {driveMeta.ratings.map((r) => (
                    <span key={r} className="block">
                      {r}
                    </span>
                  ))}
                </dd>
              </>
            )}

            {primaryCat && (
              <>
                <dt className="text-muted-foreground">Category</dt>
                <dd>
                  <Link
                    to={`/product-category/${getCategoryPath(primaryCat)}`}
                    className="font-medium text-navy hover:text-primary"
                  >
                    {getCategoryDisplayName(primaryCat)}
                  </Link>
                </dd>
              </>
            )}
          </dl>

          {product.description ? (
            <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </div>
          ) : (
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Detailed specifications and datasheets for the {product.name} are provided on
              request. Share your application and required variant, and our engineers will
              confirm the right model, technical data and availability.
            </p>
          )}

          <div className="mt-8 rounded-lg border border-border bg-tech p-4 sm:p-6">
            <h2 className="text-lg font-semibold">Request a quote</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Prices and availability are confirmed per enquiry. Or call{' '}
              <a
                href={SITE.phones[0].href}
                className="inline-flex items-center gap-1 font-medium text-primary"
              >
                <Phone className="h-3 w-3" />
                {SITE.phones[0].label}
              </a>
            </p>
            <div className="mt-5">
              <EnquiryForm
                kind="product"
                productSlug={product.slug}
                productName={fullName}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-tech py-16">
          <div className="container-site">
            <h2 className="text-2xl font-bold">Related products</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
