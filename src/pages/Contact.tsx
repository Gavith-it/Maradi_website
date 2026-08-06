import PageTransition from '@/components/layout/PageTransition';
import { Helmet } from 'react-helmet-async';
import ContactHero from '@/components/sections/contact/ContactHero';
import ContactInfo from '@/components/sections/contact/ContactInfo';
import EnquiryForm from '@/components/sections/contact/EnquiryForm';

export default function Contact() {
  return (
    <PageTransition>
      <Helmet>
        <title>Contact Us — MARADI</title>
        <meta name="description" content="Visit our Jayanagar showroom or send us an enquiry. We'd love to hear from you." />
        <meta property="og:title" content="Contact Us — MARADI" />
        <meta property="og:description" content="Visit our Jayanagar showroom or send us an enquiry. We'd love to hear from you." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <main id="main-content">
        <ContactHero />
        <section className="max-w-[1200px] mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ContactInfo />
            <EnquiryForm />
          </div>
        </section>
        <section className="bg-maradi-ivory py-12 text-center">
          <p className="font-cormorant text-2xl text-maradi-green mb-4">Prefer WhatsApp?</p>
          <a
            href="https://wa.me/919113917524"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-maradi-green text-maradi-green font-jost text-xs tracking-[0.3em] uppercase px-8 py-3 hover:bg-maradi-green hover:text-maradi-cream transition-colors"
          >
            Chat with us
          </a>
        </section>
      </main>
    </PageTransition>
  );
}
