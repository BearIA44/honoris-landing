'use client';

import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { AuroraBackground } from './ui/aurora-background';
import PhoneMockup from './PhoneMockup';

export default function Hero() {
  const lenis = useLenis();
  const scrollTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    lenis?.scrollTo(`#${id}`, { duration: 1.4 });
  };

  return (
    <section id="top" className="relative">
      <AuroraBackground className="!h-auto min-h-screen !justify-center !bg-offwhite text-ink pt-32 pb-20 overflow-hidden">
        <div className="container-x relative z-10 w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT — animated copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: 'easeInOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="eyebrow">Beta privée • Inscriptions ouvertes</span>
            </div>

            <h1 className="h-display text-[42px] sm:text-[56px] lg:text-[76px] xl:text-[84px] text-ink">
              L'IA qui ne laisse plus aucune{' '}
              <span className="italic text-accent">minute facturable</span> vous échapper.
            </h1>

            <p className="mt-8 text-lg text-muted max-w-2xl leading-relaxed">
              Chronolex est le copilote IA des avocats : il capture automatiquement le temps
              que vous passez sur chaque dossier, et l'intègre directement dans votre
              suivi. Fini les minutes oubliées, fini les fins de mois à reconstruire vos
              heures.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href="#beta" onClick={scrollTo('beta')} className="btn-accent text-base">
                Rejoindre la beta
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#comment"
                onClick={scrollTo('comment')}
                className="inline-flex items-center gap-2 text-ink font-medium hover:text-accent transition-colors duration-200"
              >
                <PlayCircle className="w-5 h-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                Comment ça marche
              </a>
            </div>

            <p className="mt-5 text-sm text-muted">
              Réservé aux avocats. 100 premiers inscrits = 6 mois offerts.
            </p>
          </motion.div>

          {/* RIGHT — static phone mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:col-span-5 items-center justify-center"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </AuroraBackground>
    </section>
  );
}
