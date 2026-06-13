'use client';
import { Phone, Mail, Clock, MapPin, MessageCircle, Globe } from 'lucide-react';

const footerLinks = {
  contact: [
    { icon: Phone, text: "+228 93 12 12 13", href: "tel:+22893121213" },
    { icon: Mail, text: "Mhdmroue474@hotmail.com", href: "mailto:Mhdmroue474@hotmail.com" },
    { icon: MapPin, text: "GTA, Lomé, Togo", href: "#contact" },
  ],
  hours: [
    { text: "Lun - Jeu: 07h - 22h" },
    { text: "Ven - Sam: 08h - 23h" },
    { text: "Dimanche: 08h - 21h" },
  ],
  social: [
    { icon: Globe, text: "RestaurantSevenDays", href: "https://facebook.com/RestaurantSevenDays" },
    { icon: MessageCircle, text: "WhatsApp", href: "https://wa.me/22893121213" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[var(--foreground)] text-white py-16">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-[var(--primary)] flex items-center justify-center">
                <span className="text-white font-bold text-xl">7</span>
              </div>
              <div>
                <span className="font-serif text-2xl font-semibold">Seven Days</span>
                <span className="block text-xs text-white/60">Restaurant</span>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed mb-6">
              Cuisine internationale et togolaise traditionnelle. Une expérience culinaire unique
              au cœur de Lomé, ouverte 7 jours sur 7.
            </p>
            <p className="text-sm text-white/50 italic">
              GTA à côté du Service des Passeports
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              {footerLinks.contact.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="flex items-center gap-3 text-white/70 hover:text-[var(--primary)] transition-colors"
                  >
                    <link.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm">{link.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Horaires</h4>
            <ul className="space-y-3">
              {footerLinks.hours.map((item, index) => (
                <li key={index} className="flex items-center gap-2 text-white/70">
                  <Clock className="w-4 h-4 text-[var(--primary)]" />
                  <span className="text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Suivez-nous</h4>
            <ul className="space-y-4">
              {footerLinks.social.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white/70 hover:text-[var(--primary)] transition-colors"
                  >
                    <link.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm">{link.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} Seven Days Restaurant. Tous droits réservés.
          </p>
          <p className="text-sm text-white/50">
            Propulsé par{' '}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--primary)] hover:underline font-medium"
            >
              Haclab Co Ltd
            </a>
            {' '}(haclab.net)
          </p>
        </div>
      </div>
    </footer>
  );
}