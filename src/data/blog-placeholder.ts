import heroPrimary from '@/assets/images/hero-primary.jpg';
import craftsmanship from '@/assets/images/craftsmanship.jpg';
import storySarees from '@/assets/images/story-sarees.jpg';
import silkFabrics from '@/assets/images/silk-fabrics.jpg';
import silkSarees from '@/assets/images/silk-sarees.jpg';
import whyChooseUs from '@/assets/images/why-choose-us.jpg';

export interface PlaceholderPost {
  title: string;
  slug: string;
  featuredImage: string | null;
  category: string;
  publishedAt: string;
  excerpt: string;
  readingTime: number;
  body: string;
}

export const placeholderPosts: PlaceholderPost[] = [
  {
    title: 'The Art of Kanjeevaram Weaving: A Journey Through Centuries',
    slug: 'art-of-kanjeevaram-weaving',
    featuredImage: heroPrimary,
    category: 'Behind the Scenes',
    publishedAt: '2026-03-20',
    excerpt: 'Step inside the weaving clusters of Kanchipuram, where generations of artisans transform raw silk into fabric of extraordinary beauty.',
    readingTime: 8,
    body: `In the quiet lanes of Kanchipuram, the rhythmic clatter of wooden looms has been a constant for over four centuries. Here, the Kanjeevaram saree is not merely woven — it is composed, much like a piece of music, with each thread carrying a note of tradition.

The process begins with the selection of raw mulberry silk, sourced from Karnataka's sericulture farms. The silk is twisted into yarn — a process called "throwing" — and then dyed using natural and synthetic dyes that have been perfected over decades. The warp and weft are prepared separately, each dyed in the precise shade that the final design demands.

What makes a Kanjeevaram truly special is the technique of interlocking the border with the body of the saree. Unlike most sarees where the border is woven as a single piece, a Kanjeevaram's border and body are woven separately on the loom and then interlocked using an additional set of threads. This "korvai" technique gives the saree its characteristic strength and allows for contrasting colours between the body and border.

The motifs tell their own stories. Temple borders echo the gopurams of South Indian temples. Paisley buttas — the mango motif — symbolise fertility and abundance. Checks and stripes called "kattam" and "vari" create geometric rhythm. Each motif is mapped on graph paper before being transferred to the loom through a system of punched cards that guide the weaver's hands.

A single Kanjeevaram saree takes between fifteen days to a month to complete, depending on the complexity of the design. The finest pieces, with heavy zari work and intricate pallus, can take even longer. It is this investment of time, skill, and patience that makes each saree not just a garment, but a piece of living heritage.

At Maradi, we work directly with master weavers who have inherited their craft across three and four generations. We believe that understanding the process deepens the appreciation — and that every woman who drapes a Kanjeevaram deserves to know the hands and hearts that made it.`,
  },
  {
    title: 'How to Care for Your Silk Saree: A Complete Guide',
    slug: 'caring-for-silk-sarees',
    featuredImage: storySarees,
    category: 'Care Guides',
    publishedAt: '2026-03-15',
    excerpt: 'Simple, time-tested steps to preserve the lustre, drape, and beauty of your silk sarees for generations to come.',
    readingTime: 5,
    body: `A silk saree is more than a purchase — it is an inheritance. With the right care, a fine silk saree can last decades, its lustre deepening with age rather than diminishing. Here are the practices we recommend to our customers at the Maradi showroom.

**Storage is everything.** Never store silk in plastic. Plastic traps moisture, which can cause mildew and weaken the fibres. Instead, wrap each saree individually in a clean muslin or cotton cloth. Store them in a cool, dry place away from direct sunlight. If you have zari-heavy sarees, place a sheet of acid-free tissue paper between folds to prevent the metal threads from tarnishing.

**Refold periodically.** Silk develops permanent creases if left folded in the same position for too long. Every three to four months, take your sarees out, air them briefly in the shade, and refold them along different lines. This simple practice prevents fibre stress and keeps the drape supple.

**Dry clean with care.** Not all dry cleaners understand silk. Find one that specialises in traditional textiles, or ask for recommendations at your local saree store. For minor stains, spot-clean with a damp cloth and mild soap — never rub, always blot. For zari sarees, professional cleaning is always the safer choice.

**Avoid perfume and deodorant contact.** The chemicals in perfumes and deodorants can discolour silk permanently. Always drape your saree after applying these products, and let them dry completely on your skin first.

**The moth question.** Neem leaves, dried lavender, or cedar blocks placed among your sarees are gentle, natural moth deterrents. Avoid naphthalene balls — their odour is difficult to remove and the chemicals can damage delicate fabrics.

A well-cared-for silk saree doesn't just survive — it becomes more beautiful. The fibres soften, the drape improves, and the colours settle into a richness that only time can give.`,
  },
  {
    title: 'Spring 2026: The Return of Natural Dyes',
    slug: 'spring-2026-natural-dyes',
    featuredImage: silkFabrics,
    category: 'Textile Trends',
    publishedAt: '2026-03-10',
    excerpt: 'This season brings a quiet revolution — a return to plant-based dyes and the earthy, luminous colours that only nature can produce.',
    readingTime: 6,
    body: `There is a shift happening in the world of Indian textiles, and it is one that feels less like a trend and more like a homecoming. After decades of synthetic dyes dominating the industry, a growing number of weavers and brands are returning to the natural dye traditions that defined Indian textiles for millennia.

The reasons are both aesthetic and ethical. Natural dyes produce colours that synthetic chemistry simply cannot replicate — a turmeric yellow that carries warmth, an indigo that deepens with every wash, a pomegranate red that shifts subtly in different lights. These are colours with depth, colours that feel alive on the fabric.

At Maradi, we have been working with a collective of dyers in South India who specialise in plant-based extraction. Their palette reads like a botanical garden: manjistha for red, indigofera for blue, myrobalan for yellow, iron rust for black. Each dye bath is prepared fresh, and the results vary slightly with every batch — making each piece genuinely one of a kind.

The sustainability argument is compelling too. Natural dyes are biodegradable, require less water in processing, and eliminate the toxic effluents that plague synthetic dyeing units. For a brand rooted in the philosophy of responsible craft, this alignment of beauty and conscience is exactly where we want to be.

This spring, look for our naturally-dyed collection at the Jayanagar showroom. The colours are softer, the hand-feel is different — there is a warmth to naturally-dyed silk that you feel the moment you touch it. It is the texture of something real.`,
  },
  {
    title: 'The Saree as a Canvas: How Weavers Compose with Thread',
    slug: 'saree-as-canvas',
    featuredImage: craftsmanship,
    category: 'Behind the Scenes',
    publishedAt: '2026-03-05',
    excerpt: 'Every saree begins as a blank warp on the loom. What happens next is part mathematics, part artistry, and entirely human.',
    readingTime: 7,
    body: `Watch a master weaver at work and you will notice something unexpected — the loom is not just a machine for producing fabric. It is an instrument, and the weaver is its musician. The rhythm of the shuttle, the tension of the warp, the sequence of the heddles lifting and lowering — these are the movements of a composition in progress.

The design process for a traditional saree begins long before the first thread is set. A "naqsha" — the design map — is drawn on graph paper, with each square representing a single intersection of warp and weft. For a complex Kanjeevaram with multiple motifs, this map can take weeks to prepare. It is then translated into a series of punched cards or digital inputs (in modern jacquard looms) that guide the pattern.

But the weaver's art goes beyond following the map. The choice of colour combinations, the weight of the zari, the density of the weave, the way the pallu transitions from the body — these are decisions that require experience, taste, and an almost intuitive understanding of how silk behaves under tension.

The body of the saree is typically the simplest part — a ground weave that provides the canvas. It is the border and pallu where the composition truly comes alive. Here, motifs are arranged with a sense of rhythm and balance that mirrors the principles of temple architecture: repetition, symmetry, and a central focal point.

At Maradi, we encourage our customers to look closely at the pallu of any saree they are considering. It is the signature of the weaver — the place where skill, creativity, and tradition converge most visibly. A great pallu is not just beautiful; it is eloquent.`,
  },
  {
    title: 'Styling Silk for Modern Occasions',
    slug: 'styling-silk-modern',
    featuredImage: whyChooseUs,
    category: 'Styling',
    publishedAt: '2026-02-28',
    excerpt: 'Silk sarees are not relics of another era. Here is how women across India are wearing them — with confidence, ease, and a distinctly contemporary flair.',
    readingTime: 5,
    body: `The silk saree has always been associated with occasions — weddings, festivals, temple visits. And while it remains the garment of choice for these moments, a quiet shift is underway. More women are choosing to wear silk in contexts that would have surprised a previous generation: at work, at brunches, even while travelling.

The key is in the drape and the pairing. A lightweight Mysore crepe silk in a solid colour, draped simply with minimal pleats, pairs beautifully with a contemporary blouse — think structured cuts, boat necks, or even a tailored jacket worn over the pallu for a formal meeting. The silk adds gravitas; the styling keeps it modern.

Accessories matter. A silk saree with traditional jewellery creates a ceremonial look. The same saree with a single statement piece — a bold cuff, contemporary earrings, or a structured handbag — transforms into something entirely different. The saree stays the same; the context changes everything.

For younger women discovering silk for the first time, we suggest starting with fabrics rather than full sarees. A silk dupatta over a simple kurta, or a silk stole with Western wear, introduces the texture and lustre of silk without the commitment of a full drape. It is a gateway — and once you feel silk against your skin, you rarely go back.

At the Maradi showroom in Jayanagar, we enjoy these conversations. Styling is personal, and there are no rules — only possibilities. Come in, drape a few options, and find what feels right for you.`,
  },
  {
    title: 'Understanding Zari: Gold, Silver, and the Art of Metal Thread',
    slug: 'understanding-zari',
    featuredImage: silkSarees,
    category: 'Textile Trends',
    publishedAt: '2026-02-20',
    excerpt: 'The gleaming thread that gives silk sarees their celestial quality has a fascinating history and a craft tradition all its own.',
    readingTime: 6,
    body: `Zari — the metallic thread that adorns the borders and pallus of India's finest silk sarees — is a craft within a craft. Its history stretches back to the Mughal courts, where gold and silver threads were woven into fabrics for royalty. Today, the art continues in clusters across India, with Surat being one of the primary centres of zari production.

Traditional "real zari" is made by flattening fine gold or silver wire and wrapping it around a silk or cotton core thread. The result is a thread that catches light with a warmth and depth that no synthetic alternative can match. When woven into a Kanjeevaram or Banarasi saree, real zari develops a rich patina over time — it doesn't just shine, it glows.

The distinction between real and imitation zari is one that every saree buyer should understand. Real zari (also called "tested zari") uses genuine silver, often gold-plated. It is heavier, more expensive, and ages beautifully. Imitation zari uses copper or polyester coated with metallic paint. It is lighter and cheaper but tends to tarnish and lose its lustre over time.

At Maradi, we are transparent about the zari in every saree we sell. Our Kanjeevaram and Banarasi collections use tested zari — and we are happy to show you the difference in person. The weight in your hands tells the story better than any label can.

When caring for zari sarees, remember: never iron directly on the zari surface, store with acid-free tissue between folds, and avoid exposing the metallic threads to moisture. Treated with respect, a real zari saree is not just a garment — it is gold you can wear.`,
  },
];
