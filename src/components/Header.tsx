import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Menu, X} from 'lucide-react';
import {PROFILE} from '../data/profile';

interface HeaderProps {
  onNavigate: (href: string) => void;
}

export function Header({onNavigate}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen ? 'liquid-glass-nav' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#apresentacao"
          onClick={(e) => handleLinkClick(e, '#apresentacao')}
          className="font-display text-2xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          {PROFILE.shortName}
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          {PROFILE.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-wine after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:origin-left after:scale-x-0 after:bg-wine after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contato"
            onClick={(e) => handleLinkClick(e, '#contato')}
            className="liquid-glass-pill-btn hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Contato
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-wine/8 md:hidden shrink-0 cursor-pointer"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Glass Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Menu móvel"
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="border-t border-wine/8 bg-ivory/92 backdrop-blur-2xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-4">
              {PROFILE.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="border-b border-wine/8 py-3 text-base font-medium text-ink transition-colors hover:text-wine"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={(e) => handleLinkClick(e, '#contato')}
                className="liquid-glass-pill-btn mt-4 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-white"
              >
                Entre em contato
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
