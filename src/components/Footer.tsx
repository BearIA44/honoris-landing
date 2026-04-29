import { Linkedin } from 'lucide-react';

const links = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Politique de confidentialité', href: '#' },
  { label: 'CGU', href: '#' },
  { label: 'Contact', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="divider-accent" />
      <div className="container-x py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <a
              href="#top"
              className="font-serif font-bold text-[32px] leading-none text-white inline-block"
            >
              Chronolex
            </a>
            <p className="mt-4 text-white/70 leading-relaxed max-w-xs">
              Le copilote IA des avocats français.
            </p>
          </div>

          <div>
            <h3 className="eyebrow">Liens</h3>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group relative inline-block text-white/80 hover:text-accent transition-colors duration-200"
                  >
                    {l.label}
                    <span className="absolute left-0 -bottom-0.5 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">Suivez-nous</h3>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                aria-label="LinkedIn Chronolex"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/20 rounded-sm text-white/80 hover:text-accent hover:border-accent transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-sm text-white/60">
            © 2026 Chronolex. Tous droits réservés. Made in France 🇫🇷
          </p>
        </div>
      </div>
    </footer>
  );
}
