import { useRef, type ReactNode } from 'react';
import { Mail, Clock, TrendingDown, type LucideIcon } from 'lucide-react';
import { FadeIn, SectionHeading } from './Section';

const cards = [
  {
    icon: Mail,
    title: 'Les mails fantômes',
    desc: "Vous répondez à 30 mails clients par jour entre deux dossiers. Chaque réponse prend 5 à 15 minutes. À la fin de la semaine, plusieurs heures de travail réel n'apparaissent nulle part dans votre facturation.",
  },
  {
    icon: Clock,
    title: 'La fin de mois cauchemar',
    desc: "Vendredi soir, vous tentez de reconstituer votre semaine de mémoire. Les heures s'estiment au doigt mouillé, et vous sous-facturez par prudence.",
  },
  {
    icon: TrendingDown,
    title: 'Les estimations imprécises',
    desc: "Vous savez que vous avez « passé environ 2 heures sur ce dossier », mais sans certitude. Le client conteste, et vous concédez.",
  },
];

function SpotlightCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: LucideIcon;
  title: string;
  desc: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    node.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={ref}
      onMouseMove={handleMouseMove}
      className="spotlight-card group relative h-full border border-subtle p-8 lg:p-10 transition-colors duration-300 hover:border-accent/60 overflow-hidden"
    >
      <div className="relative z-10">
        <Icon className="w-8 h-8 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.25} aria-hidden="true" />
        <h3 className="mt-8 font-serif font-semibold text-2xl text-ink">{title}</h3>
        <p className="mt-4 text-muted leading-relaxed">{desc}</p>
      </div>
    </article>
  );
}

export default function ProblemSection() {
  return (
    <section className="bg-offwhite py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="— LE PROBLÈME"
          title="Combien d'heures facturables perdez-vous chaque semaine ?"
          subtitle="En moyenne, un avocat oublie de comptabiliser 6 à 8 heures facturables par semaine. L'équivalent de 3 jours de travail offerts à vos clients. Chaque mois."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.1}>
              <SpotlightCard icon={card.icon} title={card.title} desc={card.desc} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
