import { FadeIn, SectionHeading } from './Section';

const steps = [
  {
    n: '01',
    title: 'Chronolex observe votre travail',
    desc: "Notre IA s'intègre discrètement à vos outils du quotidien (mails, dossiers, agenda) et identifie automatiquement le temps que vous consacrez à chaque client. Aucune surveillance, juste de la précision.",
  },
  {
    n: '02',
    title: 'Chaque action est associée au bon dossier',
    desc: "L'IA reconnaît le contexte : un mail client, un appel, la rédaction d'un acte. Elle attribue le temps au dossier concerné, avec une description claire de la tâche effectuée.",
  },
  {
    n: '03',
    title: 'Vous validez, on facture',
    desc: "En fin de journée, vous parcourez votre relevé de temps généré automatiquement. Un coup d'œil, un clic de validation, et vos heures sont prêtes à être facturées. Fini les estimations.",
  },
];

export default function HowItWorks() {
  return (
    <section id="comment" className="bg-offwhite py-24 sm:py-32 border-t border-subtle/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="— COMMENT ÇA MARCHE"
          title="Comment Chronolex transforme votre quotidien"
          subtitle="Trois étapes. Aucune saisie manuelle. Vos heures facturables se comptabilisent toutes seules pendant que vous travaillez."
        />

        <div className="mt-20 max-w-5xl">
          {steps.map((step, i) => (
            <FadeIn key={step.n} delay={i * 0.08}>
              <div
                className={[
                  'grid grid-cols-12 gap-6 lg:gap-12 items-start py-10 lg:py-14',
                  i !== 0 ? 'border-t border-subtle' : '',
                ].join(' ')}
              >
                <div className="col-span-12 sm:col-span-3">
                  <span className="block font-serif font-light text-accent leading-none text-[80px] sm:text-[96px] lg:text-[120px]">
                    {step.n}
                  </span>
                </div>
                <div className="col-span-12 sm:col-span-9 sm:pt-4">
                  <h3 className="font-serif font-semibold text-2xl lg:text-3xl text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-muted leading-relaxed text-lg max-w-2xl">
                    {step.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
