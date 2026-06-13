'use client';
import { UtensilsCrossed, MapPin, Users } from 'lucide-react';

const problems = [
  {
    icon: UtensilsCrossed,
    title: "Difficile de trouver de la bonne cuisine locale",
    description: "À Lomé, les options de vraie cuisine togolaise authentique sont rares ou de qualité inégale.",
  },
  {
    icon: MapPin,
    title: "Emplacements peu pratiques",
    description: `Beaucoup de bons restaurants sont situés dans des zones difficiles d'accès ou mal indiqués.`,
  },
  {
    icon: Users,
    title: "Manque d'options pour les familles",
    description: "Trouver un restaurant qui satisfait à la fois les adultes et les enfants peut être un défi.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-20 bg-[var(--surface)]">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)] mb-6">
            Manger local de qualité, c&apos;est parfois <span className="text-[var(--primary)] italic">difficile à trouver</span>
          </h2>
          <p className="text-lg text-[var(--muted)]">
            Nous comprenons les défis de trouver un restaurant qui offre à la fois une cuisine authentique,
            un cadre agréable, et une accessibilité pour tous.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="bg-[var(--background)] rounded-[var(--radius-xl)] p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-[var(--radius-lg)] bg-[var(--primary)]/10 flex items-center justify-center mb-6">
                <problem.icon className="w-7 h-7 text-[var(--primary)]" />
              </div>
              <h3 className="font-serif text-xl text-[var(--foreground)] mb-3">
                {problem.title}
              </h3>
              <p className="text-[var(--muted)] leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}