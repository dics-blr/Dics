import { ContactCta, PageBanner, SectionHeader } from '../components/Blocks';
import { BRANDS, INDUSTRIES, SITE_MEDIA } from '../data/site';

const MILESTONES = [
  {
    y: '1996',
    t: 'Founded in Bangalore',
    d: 'DICS is established with its head office in Bangalore. In the same year the company joins hands with Toshiba and opens its Chennai office.',
  },
  {
    y: 'Growth',
    t: 'Global automation brands',
    d: 'DICS associates with OMRON Automation, Fuji Electric, Pro-face, Autonics, CKD, IDEC, Wöhner and PATLITE.',
  },
  {
    y: 'Expansion',
    t: 'Pan-India presence',
    d: 'Offices across major cities including Chennai, Mumbai, Hyderabad, Coimbatore, Pune, Noida, Lucknow and Vizag, with presence in Hubli, Mysore and Pondicherry.',
  },
  {
    y: 'Today',
    t: 'Bangalore facility',
    d: 'Head office in a 20,000 sq ft independently owned manufacturing and test facility in Bangalore.',
  },
];

const PILLARS = [
  {
    t: 'Our mission',
    d: "To build lasting partnerships by understanding each client's challenges and operational goals, and delivering exceptional service backed by high-quality, technologically advanced automation solutions.",
  },
  {
    t: 'Our vision',
    d: 'To set the benchmark in the design, development and implementation of industrial automation systems, delivering innovative, energy-efficient solutions.',
  },
  {
    t: 'Our values',
    d: 'Integrity, responsibility, excellence, pioneering spirit and unity — fair and transparent conduct, high standards and collaborative relationships built on trust.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Digital Instruments & Control Systems"
        eyebrow="About us"
        crumbs={[{ label: 'About Us' }]}
        intro="For three decades DICS has offered information-driven, high-end products and innovative automation solutions to Indian industry."
      />

      <section className="container-site grid items-start gap-12 py-16 lg:grid-cols-2">
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <SectionHeader eyebrow="Our story" title="Engineering-led since 1996" />
          <p className="pt-2">
            Since its establishment in 1996, DICS has advanced through innovation-driven
            strategies and a strong commitment to customer satisfaction. Our ability to
            offer complete, end-to-end automation solutions has helped the company grow
            into a multidimensional organisation.
          </p>
          <p>
            Our head office is based in a 20,000 sq ft independently owned,
            state-of-the-art manufacturing and test facility in Bangalore. Well-equipped
            testing stations supported by technology-driven test equipment help us go
            deep into product-related issues and come out with working solutions.
          </p>
          <p>
            Our product service support team works to ensure customers stay connected
            with us long after commissioning.
          </p>
        </div>
        <img
          src={SITE_MEDIA.controlPanel}
          alt="Engineer working on an automation control panel"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-lg object-cover shadow-lift"
        />
      </section>

      <section className="bg-tech py-16">
        <div className="container-site">
          <SectionHeader eyebrow="Milestones" title="How DICS grew" />
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {MILESTONES.map((m) => (
              <li
                key={m.t}
                className="border-t-2 border-primary bg-card p-6 shadow-card"
              >
                <p className="font-mono text-sm font-semibold text-primary">
                  {m.y}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{m.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {m.d}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-site grid gap-6 py-16 md:grid-cols-3">
        {PILLARS.map((p) => (
          <div
            key={p.t}
            className="rounded-lg border border-border bg-card p-7"
          >
            <h2 className="text-xl font-semibold">{p.t}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
          </div>
        ))}
      </section>

      <section className="container-site pb-12 sm:pb-16">
        <div className="grid gap-8 rounded-lg bg-navy-gradient p-6 text-navy-foreground sm:p-8 md:grid-cols-2 md:p-12">
          <div>
            <h2 className="text-2xl font-bold text-navy-foreground">
              Brands we work with
            </h2>
            <p className="mt-3 text-navy-muted">
              {BRANDS.map((b) => b.name).join(' · ')}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy-foreground">
              Sectors we serve
            </h2>
            <p className="mt-3 text-navy-muted">
              {INDUSTRIES.map((i) => i.name).join(' · ')}
            </p>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
