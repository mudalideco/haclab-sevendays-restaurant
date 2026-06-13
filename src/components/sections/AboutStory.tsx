'use client';
import Image from 'next/image';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { Heart, Award, Users } from 'lucide-react';

const values = [
  { icon: Heart, text: "Fait avec amour" },
  { icon: Award, text: "Ingrédients frais" },
  { icon: Users, text: "Accueil chaleureux" },
];

export function AboutStory() {
  return (
    <section id="apropos" className="py-20 bg-[var(--surface)]">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[var(--radius-xl)] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
                alt="Seven Days Restaurant - Notre histoire"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[var(--primary)] rounded-[var(--radius-xl)] -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[var(--accent)] rounded-full -z-10 opacity-50" />
          </div>

          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full text-sm font-medium mb-6">
              Notre Histoire
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)] mb-6">
              <SplitReveal type="words">
                Une Passion pour la Cuisine
              </SplitReveal>
            </h2>
            <div className="space-y-4 text-[var(--muted)] leading-relaxed mb-8">
              <p>
                Seven Days Restaurant est né d{"'"}une passion pour la cuisine togolaise et internationale.
                Notre mission : offrir une expérience culinaire exceptionnelle, 7 jours sur 7.
              </p>
              <p>
                Situé au cœur du GTA à Lomé, notre restaurant combine l{"'"}authenticité des saveurs
                locales avec des touches internationales. Chaque plat est préparé avec des ingrédients
                frais et beaucoup d{"'"}amour.
              </p>
              <p>
                Que vous veniez pour un petit-déjeuner rapide, un déjeuner d{"'"}affaires ou un dîner
                en famille, vous trouverez toujours un accueil chaleureux et des plats délicieux.
              </p>
            </div>

            {/* Values */}
            <div className="flex flex-wrap gap-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--background)] rounded-full"
                >
                  <value.icon className="w-5 h-5 text-[var(--primary)]" />
                  <span className="text-sm font-medium text-[var(--foreground)]">{value.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}