import { PageBanner } from '../components/Blocks';
import { SITE } from '../data/site';

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner title="Privacy policy" crumbs={[{ label: 'Privacy Policy' }]} />

      <section className="container-site max-w-3xl space-y-6 py-12 sm:py-16 leading-relaxed text-muted-foreground">
        <p className="text-base text-foreground">
          Digital Instruments &amp; Control Systems (DICS) respects your privacy
          and handles all enquiry, quotation and career application information
          responsibly.
        </p>

        <h2 className="text-xl font-semibold">Information we collect</h2>
        <p>
          When you submit an enquiry or quotation request we collect the details you
          provide: name, company, email address, phone number, the product or service of
          interest and your message.
        </p>

        <h2 className="text-xl font-semibold">How we use it</h2>
        <p>
          We use this information only to respond to your enquiry, prepare quotations and
          provide technical support. We do not sell your information.
        </p>

        <h2 className="text-xl font-semibold">Storage and security</h2>
        <p>
          Enquiries are stored securely and accessed only by authorised DICS staff.
          Information is retained for as long as needed to handle your enquiry and related
          business records.
        </p>

        <h2 className="text-xl font-semibold">Third-party links</h2>
        <p>
          This website links to manufacturer websites and social media. Their privacy
          practices are governed by their own policies.
        </p>

        <h2 className="text-xl font-semibold">Contact</h2>
        <p>
          For questions about your data, contact{' '}
          <a href={`mailto:${SITE.email}`} className="text-primary">
            {SITE.email}
          </a>{' '}
          or write to {SITE.address}.
        </p>
      </section>
    </>
  );
}
