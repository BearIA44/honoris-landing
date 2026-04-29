import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goToSignup = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    lenis?.scrollTo('#beta', { duration: 1.4 });
  };

  const goToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    lenis?.scrollTo(0, { duration: 1.4 });
  };

  return (
    <header
      className={[
        'fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-out',
        scrolled
          ? 'bg-offwhite/85 backdrop-blur-md border-b border-subtle/70'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}
    >
      <div className="container-x flex items-center justify-between h-20">
        <a
          href="#top"
          onClick={goToTop}
          aria-label="Chronolex — accueil"
          className="font-serif font-bold text-[28px] leading-none text-ink"
        >
          Chronolex
        </a>

        <nav className="flex items-center gap-3">
          <a href="#beta" onClick={goToSignup} className="btn-ghost-accent text-sm">
            Rejoindre la beta
          </a>
        </nav>
      </div>
    </header>
  );
}
