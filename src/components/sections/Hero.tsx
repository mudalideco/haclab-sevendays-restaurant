'use client';
import Image from 'next/image';
import { SplitReveal } from '@/components/primitives/SplitReveal';
import { MagneticButton } from '@/components/primitives/MagneticButton';
import { ParallaxLayer } from '@/components/primitives/ParallaxLayer';
import { Phone, Clock, MapPin } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <ParallaxLayer depth={0.2} className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop"
            alt="Seven Days Restaurant ambiance"
            fill
            className="object-cover"
            priority
          />
        </ParallaxLayer>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/90 to-transparent" />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--surface)] rounded-full mb-6">
              <Clock className="w-4 h-4 text-[var(--primary)]" />
              <span className="text-sm text-[var(--muted)]">Ouvert 7 jours sur 7</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-[var(--text-hero)] leading-[1.1] mb-6">
              <SplitReveal
                as="span"
                type="chars"
                className="block text-[var(--foreground)]"
              >
                Sept Jours de Saveurs
              </SplitReveal>
              <SplitReveal
                as="span"
                type="chars"
                stagger={0.08}
                className="block text-[var(--primary)] italic"
              >
                Sept Jours de Bonheur
              </SplitReveal>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-[var(--muted)] mb-8 max-w-md">
              Cuisine internationale et togolaise traditionnelle. Une expérience culinaire
              unique au cœur de Lomé, près du Service des Passeports.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href="#menu"
                  className="inline-flex items-center px-8 py-4 bg-[var(--primary)] text-white rounded-[var(--radius-full)] text-base font-medium hover:bg-[var(--primary-hover)] transition-all hover:shadow-lg hover:shadow-[var(--primary)]/20"
                >
                  Découvrir le Menu
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="tel:+22893121213"
                  className="inline-flex items-center gap-2 px-6 py-4 border-2 border-[var(--border)] text-[var(--foreground)] rounded-[var(--radius-full)] text-base font-medium hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all"
                >
                  <Phone className="w-5 h-5" />
                  Appeler maintenant
                </a>
              </MagneticButton>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-[var(--border)]">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[var(--accent)]" />
                <span className="text-sm text-[var(--muted)]">GTA, Lomé</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-[var(--accent)]" />
                <span className="text-sm text-[var(--muted)]">+228 93 12 12 13</span>
              </div>
            </div>
          </div>

          {/* Right Content - Food Image */}
          <div className="hidden lg:block relative">
            <div className="relative w-full aspect-[4/5] rounded-[var(--radius-xl)] overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop"
                alt="Délicieux plats togolais et internationaux"
                fill
                className="object-cover"
              />
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[var(--primary)] rounded-[var(--radius-lg)] opacity-20" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[var(--accent)] rounded-full opacity-20" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-[var(--muted)]">Défiler</span>
        <div className="w-6 h-10 border-2 border-[var(--muted)] rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[var(--primary)] rounded-full" />
        </div>
      </div>
    </section>
  );
}