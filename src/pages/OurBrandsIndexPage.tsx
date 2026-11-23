import { Link } from 'react-router-dom';
import { BrandLogo, PageBanner } from '../components/Blocks';
import { BRANDS } from '../data/site';

export default function OurBrandsIndexPage() {
  return (
    <>
      <PageBanner
        title="Our Technology Partners"
        eyebrow="Leading automation manufacturers"
        crumbs={[{ label: 'Partners' }]}
        intro="Over the years DICS has associated with leading names in automation. Explore each manufacturer's products in our catalogue."
      />

      <section className="container-site grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-5">
        {BRANDS.map((brand) => (
          <Link
            key={brand.slug}
            to={`/our-brands/${brand.slug}`}
            className="group flex h-24 items-center justify-center rounded-lg border border-border bg-card p-4 transition-shadow hover:border-primary hover:shadow-lift"
          >
            <BrandLogo brand={brand} />
          </Link>
        ))}
      </section>
    </>
  );
}
