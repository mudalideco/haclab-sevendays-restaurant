'use client';
import Image from 'next/image';
import { SplitReveal } from '@/components/primitives/SplitReveal';

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop",
    alt: "Ambiance restaurant",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop",
    alt: "Plats délicieux",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop",
    alt: "Notre cuisine",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
    alt: "Espace intérieur",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
    alt: "Détail culinaire",
    span: "",
  },
];

export function Gallery() {
  return (
    <section id="galerie" className="py-20 bg-[var(--background)]">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full text-sm font-medium mb-4">
            Galerie Photos
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)]">
            <SplitReveal type="words">
              Découvrez Notre Univers
            </SplitReveal>
          </h2>
          <p className="text-lg text-[var(--muted)] mt-4 max-w-2xl mx-auto">
            Un aperçu de notre ambiance chaleureuse, nos plats appétissants et notre espace accueillant.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative rounded-[var(--radius-xl)] overflow-hidden group ${image.span}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}