'use client';
import { useEffect, useState } from 'react';
import CountUp from 'react-countup';

const stats = [
  { value: 7, suffix: "+", label: "Années d'expérience" },
  { value: 500, suffix: "+", label: "Plats au menu" },
  { value: 10000, suffix: "+", label: "Clients satisfaits" },
  { value: 7, suffix: "/7", label: "Jours d'ouverture" },
];

export function StatsBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('stats-bar');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats-bar" className="py-16 bg-[var(--accent)]">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="font-serif text-5xl md:text-6xl text-white mb-2">
                {isVisible ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2}
                    delay={index * 0.2}
                  />
                ) : (
                  "0"
                )}
                {stat.suffix}
              </div>
              <p className="text-white/80 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}