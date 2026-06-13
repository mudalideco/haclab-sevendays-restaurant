'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Dois-je réserver à l'avance?",
    answer: "Ce n'est pas obligatoire mais recommandé, surtout le week-end. Vous pouvez réserver par téléphone ou WhatsApp.",
  },
  {
    question: "Avez-vous des options végétariennes?",
    answer: "Oui! Nous proposons plusieurs plats végétariens et，我们可以adapter certains plats selon vos besoins. Informez notre équipe.",
  },
  {
    question: "Y a-t-il un parking?",
    answer: "Oui, un parking gratuit est disponible devant le restaurant pour nos clients.",
  },
  {
    question: "Proposez-vous la livraison?",
    answer: "Nous livrons dans plusieurs quartiers de Lomé. Les frais de livraison varient selon votre localisation.",
  },
  {
    question: "Quels modes de paiement acceptez-vous?",
    answer: "Nous acceptons les espèces (FCFA), Mobile Money (TMoney, Flooz), et les virements bancaires.",
  },
  {
    question: "Le restaurant est-il adapté aux enfants?",
    answer: "Absolument! Nous avons des chaises hautes, un menu enfants, et un espace agréable pour les familles.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-[var(--background)]">
      <div className="container">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-full text-sm font-medium mb-4">
            Questions Fréquentes
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[var(--foreground)]">
            FAQ
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[var(--surface)] rounded-[var(--radius-lg)] overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-[var(--foreground)] pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[var(--primary)] flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 pt-0 text-[var(--muted)] leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}