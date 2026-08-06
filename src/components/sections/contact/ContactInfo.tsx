import { Instagram, MessageCircle } from 'lucide-react';

export default function ContactInfo() {
  return (
    <div>
      <h2 className="font-cormorant text-2xl text-maradi-green mb-6">
        Maradi — Jayanagar Showroom
      </h2>

      {/* Address */}
      <address className="not-italic font-jost font-light text-maradi-charcoal leading-relaxed mb-4">
        First Floor, 189, 5th Main Rd,
        <br />
        near Metro Station Jayanagar, 4th Block,
        <br />
        Jayanagar, Bengaluru, Karnataka — 560011
      </address>
      <a
        href="https://maps.google.com/?q=Maradi+by+Mahalakshmi+Hall,+First+Floor,+189,+5th+Main+Rd,+near+Metro+Station+Jayanagar,+4th+Block,+Jayanagar,+Bengaluru,+Karnataka+560011"
        target="_blank"
        rel="noopener noreferrer"
        className="text-maradi-gold hover:underline text-sm font-jost inline-block mb-6"
      >
        View on Google Maps
      </a>

      {/* Phone */}
      <div className="mb-2">
        <a
          href="tel:+917892464074"
          className="font-jost text-maradi-charcoal hover:text-maradi-green transition-colors"
        >
          +91 78924 64074
        </a>
      </div>

      {/* Email */}
      <div className="mb-4">
        <a
          href="mailto:hello@maradi.in"
          className="font-jost text-maradi-charcoal hover:text-maradi-green transition-colors"
        >
          hello@maradi.in
        </a>
      </div>

      {/* Hours */}
      <div className="font-jost font-light text-sm text-maradi-warm-gray mt-4">
        <p>Mon–Sat: 10am – 8pm</p>
        <p>Sun: Closed</p>
      </div>

      {/* Google Maps embed */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.636034173852!2d77.58334467597143!3d12.928236587373516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae158b09333333%3A0x6b8c1d5b3d0f3c5!2sMaradi%20by%20Mahalakshmi%20Hall!5e0!3m2!1sen!2sin!4v1722930000000!5m2!1sen!2sin"
        className="w-full aspect-[4/3] border-2 border-maradi-blush mt-8"
        title="Maradi by Mahalakshmi Hall location"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />

      {/* Social links */}
      <div className="mt-6 flex gap-4">
        <a
          href="https://instagram.com/maradi.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-maradi-charcoal hover:text-maradi-green transition-colors"
          aria-label="Instagram"
        >
          <Instagram size={22} />
        </a>
        <a
          href="https://wa.me/917892464074"
          target="_blank"
          rel="noopener noreferrer"
          className="text-maradi-charcoal hover:text-maradi-green transition-colors"
          aria-label="WhatsApp"
        >
          <MessageCircle size={22} />
        </a>
      </div>
    </div>
  );
}
