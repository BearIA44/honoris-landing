import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';
import { FadeIn, SectionHeading } from './Section';

interface Benefit {
  stat: string;
  numeric?: { from: number; to: number; prefix?: string; suffix?: string };
  title: string;
  desc: string;
}

const benefits: Benefit[] = [
  {
    stat: '+15%',
    numeric: { from: 0, to: 15, prefix: '+', suffix: '%' },
    title: 'de revenus facturables',
    desc: "Récupérez les heures que vous oubliez aujourd'hui de comptabiliser.",
  },
  {
    stat: '0',
    numeric: { from: 8, to: 0 },
    title: 'minute de saisie manuelle',
    desc: "L'IA fait tout. Vous validez en un clic, en fin de journée.",
  },
  {
    stat: '100%',
    numeric: { from: 0, to: 100, suffix: '%' },
    title: 'de précision',
    desc: 'Fini les estimations approximatives. Chaque tâche est tracée à la minute.',
  },
  {
    stat: 'RGPD',
    title: 'Données hébergées en France',
    desc: 'Conformité totale au secret professionnel. Vos données ne quittent jamais le territoire.',
  },
];

function AnimatedNumber({
  from,
  to,
  prefix = '',
  suffix = '',
  long,
}: {
  from: number;
  to: number;
  prefix?: string;
  suffix?: string;
  long: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(from, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(value) {
        node.textContent = `${prefix}${Math.round(value)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, from, to, prefix, suffix]);

  return (
    <span
      ref={ref}
      className={[
        'font-serif font-bold leading-none text-ink tabular-nums',
        long
          ? 'text-[64px] sm:text-[80px] lg:text-[88px]'
          : 'text-[80px] sm:text-[96px] lg:text-[112px]',
      ].join(' ')}
    >
      {`${prefix}${from}${suffix}`}
    </span>
  );
}

export default function Benefits() {
  return (
    <section className="bg-offwhite py-24 sm:py-32 border-t border-subtle/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="— LES BÉNÉFICES"
          title="Ce que Chronolex vous fait gagner"
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 lg:gap-x-20 lg:gap-y-20">
          {benefits.map((b, i) => {
            const long = b.stat.length > 3;
            return (
              <FadeIn key={b.title} delay={i * 0.08}>
                <div className="flex flex-col">
                  {b.numeric ? (
                    <AnimatedNumber
                      from={b.numeric.from}
                      to={b.numeric.to}
                      prefix={b.numeric.prefix}
                      suffix={b.numeric.suffix}
                      long={long}
                    />
                  ) : (
                    <span
                      className={[
                        'font-serif font-bold leading-none text-ink',
                        long
                          ? 'text-[64px] sm:text-[80px] lg:text-[88px]'
                          : 'text-[80px] sm:text-[96px] lg:text-[112px]',
                      ].join(' ')}
                    >
                      {b.stat}
                    </span>
                  )}
                  <h3 className="mt-6 font-serif font-semibold text-2xl text-ink">{b.title}</h3>
                  <p className="mt-3 text-muted leading-relaxed max-w-md">{b.desc}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
