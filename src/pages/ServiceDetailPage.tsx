import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { CategoryCard, PageBanner } from '../components/Blocks';
import { EnquiryForm } from '../components/EnquiryForm';
import { SERVICES } from '../data/site';
import { getCategory, getCategoryProducts } from '../lib/catalog';
import NotFoundPage from './NotFoundPage';

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedCategories = service.related
    .map((s) => getCategory(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <PageBanner
        title={service.title}
        eyebrow="Service"
        intro={service.short}
        image={service.image}
        imageAlt={service.title}
        imageFit={service.imageFit ?? 'cover'}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      />

      <section className="container-site grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div className="min-w-0">
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            {service.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <h2 className="mt-12 text-2xl font-bold">Challenges we help solve</h2>
          <ul className="mt-5 grid gap-3">
            {service.challenges.map((ch) => (
              <li key={ch} className="flex gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                {ch}
              </li>
            ))}
          </ul>

          {relatedCategories.length > 0 && (
            <>
              <h2 className="mt-12 text-2xl font-bold">Related products</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {relatedCategories.map((cat) => (
                  <CategoryCard
                    key={cat.slug}
                    c={cat}
                    image={cat.image ?? getCategoryProducts(cat)[0]?.images[0]}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <aside className="h-fit min-w-0 rounded-lg border border-border bg-card p-5 shadow-card sm:p-6 lg:sticky lg:top-40">
          <h2 className="text-xl font-semibold">Enquire about {service.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tell us about your machine or process. See all{' '}
            <Link to="/services" className="text-primary hover:underline">
              services
            </Link>
            .
          </p>
          <div className="mt-5">
            <EnquiryForm compact />
          </div>
        </aside>
      </section>
    </>
  );
}
