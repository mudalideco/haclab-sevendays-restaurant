'use client';
import Image from 'next/image';
import { SplitReveal } from '@/components/primitives/SplitReveal';

const signatureDishes = [
  {
    name: "Poulet Yassa",
    description: "Poulet mariné et grillé avec une sauce oignon-citron abundante, un classique togolais.",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=600&auto=format&fit=crop",
    price: "4,500 FCFA",
  },
  {
    name: " Poisson Grillé",
    description: "Poisson frais du Golfe de Guinée, grillé et accompagné de bananes plantains et condiments.",
    image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=600&auto=format&fit=crop",
    price: "6,000 FCFA",
  },
  {
    name: "Fufu avec Sauce Arachide",
    description: "Plat traditionnel togolais avec couscous de manioc et sauce arachide onctueuse.",
    image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=600&auto=format&fit=crop",
    price: "3,500 FCFA",
  },
];

export function SignatureDishes() {
  return (
    <section className="py-20 bg-[var(--background)]">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full text-sm font-medium mb-4">
            Nos Spécialités
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)]">
            <SplitReveal type="words">
              Plats Signatures
            </SplitReveal>
          </h2>
          <p className="text-lg text-[var(--muted)] mt-4 max-w-2xl mx-auto">
            Des recettes traditionnelles togolaises préparées avec amour et des ingrédients frais.
            Chaque plat raconte une histoire.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {signatureDishes.map((dish, index) => (
            <div
              key={index}
              className="group bg-[var(--surface)] rounded-[var(--radius-xl)] overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-[var(--primary)] text-white px-3 py-1 rounded-full text-sm font-medium">
                  {dish.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-[var(--foreground)] mb-2">
                  {dish.name}
                </h3>
                <p className="text-[var(--muted)] leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}