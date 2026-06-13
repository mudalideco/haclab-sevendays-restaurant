'use client';
import { MagneticButton } from '@/components/primitives/MagneticButton';
import { Phone, MessageCircle, Calendar } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-20 bg-[var(--foreground)]">
      <div className="container text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
          Prêt à Réserver Votre Table?
        </h2>
        <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
          Appelez-nous ou envoyez un WhatsApp pour réserver. Nous sommes ouverts 7 jours sur 7
          pour vous accueillir!
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <MagneticButton>
            <a
              href="tel:+22893121213"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--primary)] text-white rounded-[var(--radius-full)] text-lg font-medium hover:bg-[var(--primary-hover)] transition-all"
            >
              <Phone className="w-5 h-5" />
              Appeler Maintenant
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="https://wa.me/22893121213?text=Bonjour%20Seven%20Days%20Restaurant%2C%20je%20souhaite%20réserver%20une%20table."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--accent)] text-white rounded-[var(--radius-full)] text-lg font-medium hover:bg-[var(--accent-hover)] transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Réserver sur WhatsApp
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="#menu"
              className="inline-flex items-center gap-3 px-8 py-4 border-2 border-white/30 text-white rounded-[var(--radius-full)] text-lg font-medium hover:bg-white/10 transition-all"
            >
              <Calendar className="w-5 h-5" />
              Voir le Menu
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}