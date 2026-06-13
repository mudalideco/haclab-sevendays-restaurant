'use client';
import Image from 'next/image';
import { Coffee, Sun, Moon, Wine } from 'lucide-react';

const menuCategories = [
  {
    name: "Petits-Déjeuners",
    icon: Coffee,
    items: ["Omelette nature", "Pain perdu", "Café au lait", "Thé touba"],
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=600&auto=format&fit=crop",
    featured: true,
  },
  {
    name: "Déjeuners",
    icon: Sun,
    items: ["Riz Jollof", "Poulet Yassa", "Kedjenou", "Attiéké poisson"],
    image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?q=80&w=600&auto=format&fit=crop",
    featured: false,
  },
  {
    name: "Dîners",
    icon: Moon,
    items: ["Grillades mixtes", "Poisson braisé", "Fufu sauce feuille", "Riz sauce tomato"],
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop",
    featured: false,
  },
  {
    name: "Boissons",
    icon: Wine,
    items: ["Jus naturels", "Bissap", "Gingembre frais", "Cocktails maison"],
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=600&auto=format&fit=crop",
    featured: false,
  },
];

export function FullMenu() {
  return (
    <section id="menu" className="py-20 bg-[var(--surface-alt)]">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full text-sm font-medium mb-4">
            Notre Carte
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)] mb-4">
            Menu Complet
          </h2>
          <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto">
            Une variété de plats internationaux et togolais pour satisfaire tous les goûts,
            7 jours sur 7.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[280px]">
          {menuCategories.map((category, index) => (
            <div
              key={index}
              className={`group relative rounded-[var(--radius-xl)] overflow-hidden ${
                category.featured ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="w-10 h-10 rounded-full bg-[var(--primary)] flex items-center justify-center mb-3">
                  <category.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className={`font-serif text-white mb-2 ${category.featured ? 'text-3xl' : 'text-xl'}`}>
                  {category.name}
                </h3>
                <ul className="text-white/80 text-sm space-y-1">
                  {category.items.slice(0, 3).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                  {category.items.length > 3 && (
                    <li className="text-[var(--primary)]">+{category.items.length - 3} autres</li>
                  )}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}