import { Lock, Globe, ShieldCheck } from 'lucide-react';
import { FadeIn, SectionHeading } from './Section';

const badges = [
  { icon: Lock, label: 'Chiffrement bout-en-bout' },
  { icon: Globe, label: 'Hébergement France' },
  { icon: ShieldCheck, label: 'Conforme RGPD' },
];

export default function Confidentiality() {
  return (
    <section className="bg-navy text-white py-24 sm:py-32 relative overflow-hidden">
      {/* subtle accent radial */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl"
      />
      <div className="container-x relative">
        <SectionHeading
          invert
          eyebrow="— CONFIDENTIALITÉ"
          title={
            <>
              Le secret professionnel{' '}
              <span className="italic text-accent-light">n'est pas négociable.</span>
            </>
          }
          subtitle="Chronolex est conçu en collaboration avec des avocats. Vos données sont chiffrées de bout en bout, hébergées en France, et restent votre propriété exclusive. Aucune donnée client n'est partagée, ni utilisée pour entraîner notre IA."
        />

        <div className="mt-14 flex flex-wrap gap-4">
          {badges.map((b, i) => (
            <FadeIn key={b.label} delay={i * 0.08}>
              <div className="inline-flex items-center gap-3 px-5 py-3 border border-accent-light/40 rounded-sm bg-white/[0.02] hover:border-accent-light transition-colors duration-200">
                <b.icon className="w-5 h-5 text-accent-light" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-sm tracking-wide text-white/90">{b.label}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
