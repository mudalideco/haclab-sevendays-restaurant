'use client';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Koffi A.",
    location: "Lomé",
    rating: 5,
    quote: "Le meilleur poulet yassa de tout Lomé! L'ambiance est super et le service impeccable. Je recommande vivement!",
  },
  {
    name: "Marie L.",
    location: "Kpalimé",
    rating: 5,
    quote: "Nous avons dine en famille et tout était parfait. Les portions sont généreuses et les prix très corrects. Retour garanti!",
  },
  {
    name: "Mensah D.",
    location: "Cotonou",
    rating: 5,
    quote: "Un vrai coup de cœur! La cuisine togolaise authentique dans un cadre moderne. Le fish grillé est une merveille.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-[var(--surface)]">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-[var(--accent)]/10 text-[var(--accent)] rounded-full text-sm font-medium mb-4">
            Témoignages
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)]">
            Ce Que Disent Nos Clients
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[var(--background)] rounded-[var(--radius-xl)] p-8 relative hover:shadow-lg transition-shadow"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[var(--primary)]/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[var(--primary)] text-[var(--primary)]" />
                ))}
              </div>

              <p className="text-[var(--muted)] leading-relaxed mb-6 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div>
                <p className="font-semibold text-[var(--foreground)]">{testimonial.name}</p>
                <p className="text-sm text-[var(--muted)]">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}