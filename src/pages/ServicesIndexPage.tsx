import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ContactCta, PageBanner } from '../components/Blocks';
import { SERVICES, SITE_MEDIA } from '../data/site';

export default function ServicesIndexPage() {
  return (
    <>
      <PageBanner
        title="Engineering & service capabilities"
        eyebrow="Services"
        crumbs={[{ label: 'Services' }]}
        image="/assets/site/system-integration.jpg"
        imageAlt="Engineers commissioning industrial automation panels"
        imageFit="cover"
        intro="With three decades of domain expertise, DICS designs, engineers and implements control architectures — PLC automation, SCADA, HMI, motion control and process instrumentation."
      />

      <section className="container-site grid gap-12 py-16 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <img
            src={SITE_MEDIA.controlPanel}
            alt="Engineer programming a control panel"
            loading="lazy"
            className="mb-6 aspect-[4/3] w-full rounded-lg object-cover"
          />
          <p>
            Founded in 1996 in Bangalore, DICS was established to address the increasing
            demand for robust automation and control solutions within manufacturing and
            process industries.
          </p>
          <p>
            From system retrofits to greenfield automation deployments, we provide
            end-to-end project execution — encompassing electrical design, panel
            fabrication, software development, field commissioning and lifecycle support.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary/40 hover:shadow-lift"
              >
                <div
                  className={`aspect-[16/9] overflow-hidden border-b border-border ${
                    s.imageFit === 'contain' ? 'bg-card p-3' : 'bg-muted'
                  }`}
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      s.imageFit === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-lg font-semibold group-hover:text-primary">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
                    Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactCta />
    </>
  );
}
