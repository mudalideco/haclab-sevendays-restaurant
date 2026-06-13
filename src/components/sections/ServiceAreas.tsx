'use client';
import { MapPin } from 'lucide-react';

const areas = [
  "GTA - Centre-ville",
  "Bé-Kpota",
  "Adidogomé",
  "Kégué",
  "Agoè",
  "Bè",
  "Kpalimé (environ 120km)",
  "Aného",
];

export function ServiceAreas() {
  return (
    <section className="py-20 bg-[var(--background)]">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full text-sm font-medium mb-6">
              Zones de Service
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)] mb-6">
              Où Nous Trouver
            </h2>
            <p className="text-lg text-[var(--muted)] mb-8 leading-relaxed">
              Notre restaurant est facilement accessible depuis le centre-ville de Lomé.
              Nous sommes idéalement situés près du Service des Passeports, un point de repère
              bien connu de tous.
            </p>

            <div className="flex items-start gap-3 text-[var(--foreground)]">
              <MapPin className="w-6 h-6 text-[var(--primary)] flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Adresse Principale</p>
                <p className="text-[var(--muted)]">
                  GTA à côté du Service des Passeports<br />
                  Lomé, Togo
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[var(--surface)] rounded-[var(--radius-xl)] p-8">
            <h3 className="font-semibold text-[var(--foreground)] mb-4">
              Zones de livraison et d{"'"}accès :
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {areas.map((area, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
                  <span className="text-[var(--muted)]">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}