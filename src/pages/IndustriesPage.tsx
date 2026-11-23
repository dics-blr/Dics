import { Factory } from 'lucide-react';
import { ContactCta, PageBanner } from '../components/Blocks';
import { INDUSTRIES } from '../data/site';

export default function IndustriesPage() {
  return (
    <>
      <PageBanner
        title="Industries served"
        eyebrow="Sectors"
        crumbs={[{ label: 'Industries' }]}
        intro="Prominent sectors DICS continues to serve include automobile, food & pharma, material handling, printing & packaging, hoist & crane, power, solar, textile, steel, semiconductor and elevator."
      />

      <section className="container-site grid gap-6 py-16 md:grid-cols-2">
        {INDUSTRIES.map((ind) => (
          <article
            key={ind.slug}
            id={ind.slug}
            className="flex scroll-mt-40 overflow-hidden rounded-lg border border-border bg-card shadow-card"
          >
            {ind.image ? (
              <img
                src={ind.image}
                alt={`${ind.name} production environment`}
                loading="lazy"
                className="w-2/5 shrink-0 object-cover"
              />
            ) : (
              <div className="bg-navy-gradient grid w-2/5 shrink-0 place-items-center">
                <Factory
                  className="h-10 w-10 text-navy-foreground"
                  aria-hidden="true"
                />
              </div>
            )}
            <div className="p-6">
              <h2 className="text-xl font-semibold">{ind.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {ind.text}
              </p>
            </div>
          </article>
        ))}
      </section>

      <ContactCta />
    </>
  );
}
