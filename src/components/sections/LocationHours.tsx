'use client';
import { Phone, Clock, MapPin, MessageCircle } from 'lucide-react';

const hours = [
  { day: "Lundi", hours: "07:00 - 22:00" },
  { day: "Mardi", hours: "07:00 - 22:00" },
  { day: "Mercredi", hours: "07:00 - 22:00" },
  { day: "Jeudi", hours: "07:00 - 22:00" },
  { day: "Vendredi", hours: "07:00 - 23:00" },
  { day: "Samedi", hours: "08:00 - 23:00" },
  { day: "Dimanche", hours: "08:00 - 21:00" },
];

export function LocationHours() {
  return (
    <section id="contact" className="py-20 bg-[var(--surface)]">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full text-sm font-medium mb-4">
            Nous Trouver
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)]">
            localisation et Horaires
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map placeholder */}
          <div className="relative bg-[var(--surface-alt)] rounded-[var(--radius-xl)] overflow-hidden min-h-[400px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-[var(--primary)] mx-auto mb-4" />
                <p className="font-semibold text-[var(--foreground)]">Carte Interactive</p>
                <p className="text-sm text-[var(--muted)] mt-2">
                  GTA, près du Service des Passeports<br />
                  Lomé, Togo
                </p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-8">
            {/* Hours */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-[var(--primary)]" />
                <h3 className="font-semibold text-xl text-[var(--foreground)]">Horaires d{"'"}Ouverture</h3>
              </div>
              <div className="space-y-2">
                {hours.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-[var(--border)] last:border-0"
                  >
                    <span className="text-[var(--foreground)]">{item.day}</span>
                    <span className="text-[var(--muted)] font-medium">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-4">
              <a
                href="tel:+22893121213"
                className="flex items-center gap-4 p-4 bg-[var(--background)] rounded-[var(--radius-lg)] hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[var(--primary)]" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Appelez-nous</p>
                  <p className="text-[var(--muted)]">+228 93 12 12 13</p>
                </div>
              </a>

              <a
                href="https://wa.me/22893121213"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[var(--background)] rounded-[var(--radius-lg)] hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-[var(--accent)]" />
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">WhatsApp</p>
                  <p className="text-[var(--muted)]">+228 93 12 12 13</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 bg-[var(--background)] rounded-[var(--radius-lg)]">
                <MapPin className="w-6 h-6 text-[var(--primary)] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[var(--foreground)]">Adresse</p>
                  <p className="text-[var(--muted)]">
                    GTA à côté du Service des Passeports<br />
                    Lomé, Togo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}