import contactImage from '@/assets/images/contact.jpg';

export default function ContactHero() {
  return (
    <section className="min-h-[50vh] relative overflow-hidden flex items-center justify-center">
      <img
        src={contactImage}
        alt="Maradi showroom"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      <div className="relative z-10 text-center px-6">
        <span className="font-jost text-xs tracking-[0.3em] uppercase text-maradi-gold mb-4 block">
          Get in Touch
        </span>
        <h1 className="font-cormorant font-light text-4xl md:text-5xl text-white">
          We'd Love to Hear From You
        </h1>
      </div>
    </section>
  );
}
