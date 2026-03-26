import { PortableText } from '@portabletext/react';
import { urlFor } from '@/lib/sanity';

const components = {
  block: {
    h2: ({ children }: any) => (
      <h2 className="font-cormorant text-2xl text-maradi-green mt-10 mb-4">{children}</h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="font-cormorant text-xl text-maradi-green mt-8 mb-3">{children}</h3>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-2 border-maradi-gold pl-6 my-8 font-cormorant italic text-xl text-maradi-green">
        {children}
      </blockquote>
    ),
    normal: ({ children }: any) => (
      <p className="font-jost font-light text-maradi-charcoal leading-[1.9] mb-6">{children}</p>
    ),
  },
  marks: {
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        className="text-maradi-green underline hover:text-maradi-gold transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }: any) => (
      <img
        src={urlFor(value).width(1200).url()}
        alt={value.alt || ''}
        className="w-full my-8"
      />
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc pl-6 mb-6 space-y-2 font-jost font-light text-maradi-charcoal">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal pl-6 mb-6 space-y-2 font-jost font-light text-maradi-charcoal">
        {children}
      </ol>
    ),
  },
};

export default function BlogPostContent({ body }: { body: any }) {
  if (!body) return null;
  return (
    <div className="prose-maradi">
      <PortableText value={body} components={components} />
    </div>
  );
}
