'use client';
import { Search, ChefHat, Smile } from 'lucide-react';
import { SplitReveal } from '@/components/primitives/SplitReveal';

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Trouvez-nous",
    description: "Nous sommes situés au GTA, à côté du Service des Passeports à Lomé. Facile à trouver, facile à stationner.",
  },
  {
    number: "02",
    icon: ChefHat,
    title: "Choisissez et Commandez",
    description: "Explorez notre menu varié de plats internationaux et togolais. Notre équipe vous conseille avec plaisir.",
  },
  {
    number: "03",
    icon: Smile,
    title: "Dégustez",
    description: "Savourez votre repas dans notre ambiance chaleureuse et familiale. Retournez quand vous voulez!",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-[var(--background)]">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full text-sm font-medium mb-4">
            Simple et Facile
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)]">
            <SplitReveal type="words">
              Comment Ça Marche
            </SplitReveal>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-[var(--border)]" />

          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              <div className="relative inline-flex mb-6">
                <div className="w-16 h-16 rounded-full bg-[var(--surface)] flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-[var(--primary)]" />
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[var(--accent)] text-white text-sm font-bold flex items-center justify-center">
                  {step.number}
                </span>
              </div>
              <h3 className="font-serif text-xl text-[var(--foreground)] mb-3">
                {step.title}
              </h3>
              <p className="text-[var(--muted)] max-w-xs mx-auto leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}