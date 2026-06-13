'use client';
import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { MagneticButton } from '@/components/primitives/MagneticButton';

const navLinks = [
  { name: 'Accueil', href: '#accueil' },
  { name: 'Menu', href: '#menu' },
  { name: 'À Propos', href: '#apropos' },
  { name: 'Galerie', href: '#galerie' },
  { name: 'Contact', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[var(--background)]/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="#accueil" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[var(--primary)] flex items-center justify-center">
              <span className="text-white font-bold text-lg">7</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-xl font-semibold text-[var(--foreground)]">
                Seven Days
              </span>
              <span className="block text-xs text-[var(--muted)]">Restaurant</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[var(--primary)] after:transition-all hover:after:w-full"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA + Phone */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+22893121213"
              className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--primary)] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+228 93 12 12 13</span>
            </a>
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center px-5 py-2.5 bg-[var(--primary)] text-white rounded-[var(--radius-full)] text-sm font-medium hover:bg-[var(--primary-hover)] transition-colors"
              >
                Réserver
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[var(--foreground)]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-[var(--border)] pt-4">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="block text-lg font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="tel:+22893121213"
                className="flex items-center gap-2 text-[var(--muted)]"
              >
                <Phone className="w-4 h-4" />
                +228 93 12 12 13
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[var(--primary)] text-white rounded-[var(--radius-full)] text-sm font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Réserver une table
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}