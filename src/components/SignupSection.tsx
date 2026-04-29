import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { FadeIn, SectionHeading } from './Section';

const schema = z.object({
  email: z
    .string()
    .min(1, 'Email requis')
    .email('Adresse email invalide'),
  segment: z.string().optional(),
  // Hidden honeypot — must stay empty.
  website: z.string().max(0, 'Champ invalide').optional(),
});

type FormValues = z.infer<typeof schema>;

const segments = [
  'Avocat indépendant',
  'Cabinet 2-5 personnes',
  'Cabinet 5-30 personnes',
  'Cabinet 30+ personnes',
  'Autre',
];

export default function SignupSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', segment: '', website: '' },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !body.ok) {
        throw new Error(body.error || `HTTP ${res.status}`);
      }
      toast.success('Merci ! Vous êtes sur la liste.');
      reset();
    } catch (err) {
      console.error('[Chronolex signup] error', err);
      toast.error("Inscription impossible. Réessayez dans un instant.");
    }
  };

  return (
    <section id="beta" className="bg-offwhite py-24 sm:py-32 border-t border-subtle/60">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="— BETA PRIVÉE"
          title={
            <>
              Soyez parmi les{' '}
              <span className="italic text-accent">100 premiers avocats</span> à utiliser
              Chronolex.
            </>
          }
          subtitle="Inscription gratuite. Beta privée à venir. 6 mois offerts pour les premiers inscrits."
        />

        <FadeIn delay={0.1}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="mt-14 max-w-[600px] mx-auto bg-white border border-subtle p-8 sm:p-10 lg:p-12 shadow-soft"
          >
            <div className="space-y-7">
              {/* Honeypot — visually hidden, off the tab order, off-screen. Bots fill it. */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                }}
              >
                <label htmlFor="website">Ne pas remplir</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('website')}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block eyebrow !text-ink/70 mb-3"
                >
                  Adresse email professionnelle
                </label>
                <input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="votre@email.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={[
                    'w-full bg-transparent border-b px-0 py-3 text-ink placeholder:text-muted/60',
                    'focus:outline-none focus:border-accent transition-colors',
                    errors.email ? 'border-red-400' : 'border-subtle',
                  ].join(' ')}
                  {...register('email')}
                />
                {errors.email && (
                  <p id="email-error" className="mt-2 text-sm text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="segment" className="block eyebrow !text-ink/70 mb-3">
                  Vous êtes…
                </label>
                <div className="relative">
                  <select
                    id="segment"
                    defaultValue=""
                    className="w-full appearance-none bg-transparent border-b border-subtle px-0 py-3 text-ink focus:outline-none focus:border-accent transition-colors cursor-pointer pr-8"
                    {...register('segment')}
                  >
                    <option value="" disabled>
                      Sélectionner (optionnel)
                    </option>
                    {segments.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-muted"
                  >
                    ▾
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-accent w-full !py-4 text-sm uppercase tracking-widest2 disabled:opacity-60"
              >
                {isSubmitting ? 'Envoi en cours…' : 'Rejoindre la beta privée'}
                {!isSubmitting && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-muted max-w-[600px] mx-auto leading-relaxed">
            En vous inscrivant, vous acceptez de recevoir nos emails. Désinscription en un
            clic. Vos données ne seront jamais partagées.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
