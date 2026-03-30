import { Container } from "@/components/layout/Container";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { contactContent } from "@/content/contact";
import { pageCopy } from "@/content/pages";
import { siteConfig } from "@/content/site";
import { makeMetadata } from "@/lib/metadata";

export const metadata = makeMetadata(
  "Contact",
  pageCopy.contact.description,
  "/contact",
  "/og/contact-og.jpg"
);

export default function ContactPage() {
  return (
    <>
      <PageHero title={pageCopy.contact.title} description={pageCopy.contact.description} />
      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6 text-slate-700">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">{contactContent.officeHeading}</h2>
              <p className="mt-2">{siteConfig.contact.location}</p>
              <p>
                <a href={`mailto:${siteConfig.contact.email}`} className="text-brand-600 hover:text-brand-700">
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>
                <a href={siteConfig.contact.phonePrimary.telHref} className="text-brand-600 hover:text-brand-700">
                  {siteConfig.contact.phonePrimary.display}
                </a>
              </p>
              <p>
                <a href={siteConfig.contact.phoneSecondary.telHref} className="text-brand-600 hover:text-brand-700">
                  {siteConfig.contact.phoneSecondary.display}
                </a>
              </p>
            </div>
            <p className="leading-relaxed">{contactContent.intro}</p>
            <p className="text-sm text-slate-600">{contactContent.responseTime}</p>
            <p className="text-xs text-slate-500">{contactContent.privacyNote}</p>
          </div>
          <div>
            <p className="mb-4 text-sm text-slate-600">{contactContent.formNote}</p>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
