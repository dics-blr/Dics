import * as React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageBanner, ProductImage } from '../components/Blocks';
import { EnquiryForm } from '../components/EnquiryForm';
import { SITE } from '../data/site';
import { getProduct } from '../lib/catalog';

export default function RequestQuotePage() {
  const [searchParams] = useSearchParams();
  const productSlug = searchParams.get('product') ?? '';
  const product = productSlug ? getProduct(productSlug) : undefined;
  const fullName = product ? `${product.brand ?? ''} ${product.name}`.trim() : '';

  return (
    <>
      <PageBanner
        title="Request a quote"
        eyebrow="Quotation"
        crumbs={[{ label: 'Request a Quote' }]}
        intro="Share the products, part numbers or engineering support you need and our team will respond with pricing and availability."
      />

      <section className="container-site grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-lg border border-border bg-card p-6 shadow-card md:p-8">
          <EnquiryForm
            kind={product ? 'product' : 'quote'}
            productSlug={product?.slug}
            productName={fullName || undefined}
          />
        </div>

        <aside className="space-y-5">
          {product && (
            <div className="flex gap-4 rounded-lg border border-border bg-card p-4">
              <ProductImage
                src={product.images[0]}
                alt={fullName}
                className="h-20 w-20 shrink-0"
              />
              <div>
                <p className="font-mono text-xs text-primary">{product.brand}</p>
                <Link
                  to={`/product/${product.slug}`}
                  className="font-semibold text-navy hover:text-primary"
                >
                  {product.name}
                </Link>
              </div>
            </div>
          )}

          <div className="rounded-lg bg-tech p-6 text-sm leading-relaxed text-muted-foreground">
            <h2 className="text-lg font-semibold">Prefer to call?</h2>
            <p className="mt-2">
              Bangalore head office:{' '}
              {SITE.phones.map((p, idx) => (
                <React.Fragment key={p.href}>
                  {idx > 0 && ', '}
                  <a href={p.href} className="font-medium text-primary">
                    {p.label}
                  </a>
                </React.Fragment>
              ))}
            </p>
            <p className="mt-1">
              Email:{' '}
              <a href={`mailto:${SITE.email}`} className="font-medium text-primary">
                {SITE.email}
              </a>
            </p>
            <p className="mt-4">
              Regional office contacts are on the{' '}
              <Link to="/contact-us" className="font-medium text-primary hover:underline">
                contact page
              </Link>
              .
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
