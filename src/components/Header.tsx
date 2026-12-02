import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { scrollToTop } from './ScrollManager';
import { Chevron, Close } from './Icons';
import { services } from '../data/services';
import { sectors } from '../data/sectors';
import { projects } from '../data/projects';
import { Lang, LANGS, to, useT } from '../i18n';
import { translatePath } from '../i18n/paths';
import '../styles/components/Header.css';

interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string; note?: string }[];
}

/** Main menu structure; Services / What We Do / Projects get dropdowns built from the data files. */
function useNavigation(lang: Lang): NavItem[] {
  const sr = lang === 'sr';
  return [
    { label: sr ? 'O nama' : 'About', to: to(lang, 'about') },
    {
      label: sr ? 'Usluge' : 'Services',
      to: to(lang, 'services'),
      children: [
        { label: sr ? 'Sve usluge' : 'All services', to: to(lang, 'services') },
        ...services.map((s) => ({ label: s.title[lang], to: to(lang, 'services', s.slug[lang]), note: s.number })),
      ],
    },
    {
      label: sr ? 'Šta radimo' : 'What We Do',
      to: to(lang, 'sectors'),
      children: [
        { label: sr ? 'Pregled' : 'Overview', to: to(lang, 'sectors') },
        ...sectors.map((s) => ({ label: s.title[lang], to: to(lang, 'sectors', s.slug[lang]), note: s.number })),
      ],
    },
    {
      label: sr ? 'Projekti' : 'Projects',
      to: to(lang, 'projects'),
      children: [
        { label: sr ? 'Svi projekti' : 'All projects', to: to(lang, 'projects') },
        ...projects.map((p) => ({ label: p.title[lang], to: to(lang, 'projects', p.slug[lang]), note: p.country[lang] })),
      ],
    },
  ];
}

/** SR / EN switch - links to the same page in the other language. */
function LangSwitch({ className = '', tabIndex }: { className?: string; tabIndex?: number }) {
  const { pathname, search } = useLocation();
  const { lang, t } = useT();
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t({ sr: 'Jezik', en: 'Language' })}>
      {LANGS.map((l) => (
        <Link
          key={l}
          to={translatePath(pathname, l) + (l === lang ? search : '')}
          hrefLang={l}
          lang={l}
          className={l === lang ? 'is-active' : ''}
          aria-current={l === lang ? 'true' : undefined}
          aria-label={l === 'sr' ? 'Srpski' : 'English'}
          tabIndex={tabIndex}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

/**
 * Sticky site header: logo, desktop nav with dropdowns, language switch, contact button,
 * and a full-screen mobile menu behind the burger button.
 */
export default function Header() {
  const { pathname } = useLocation();
  const { lang, t } = useT();
  const navigation = useNavigation(lang);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // On the home page the header is transparent over the hero image
  const overHero = pathname === to(lang, 'home');

  // Becomes solid after scrolling 40px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
    setMobileSub(null);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Esc closes everything; clicking outside the nav closes the open dropdown
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpenDropdown(null); setMenuOpen(false); }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const solid = scrolled || !overHero || menuOpen;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const contactLabel = t({ sr: 'Kontakt', en: 'Contact us' });

  return (
    <header className={`site-header ${solid ? 'is-solid' : 'is-transparent'} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="container container--fluid site-header__inner">
        <Link to={to(lang, 'home')} className="site-header__logo" onClick={() => { setMenuOpen(false); scrollToTop(true); }} aria-label={t({ sr: 'MQ Studio - početna', en: 'MQ Studio - home' })}>
          <Logo />
        </Link>

        {/* Desktop navigation: dropdowns open on hover, or via the chevron button (click/keyboard) */}
        <nav className="main-nav" aria-label={t({ sr: 'Glavni meni', en: 'Main' })} ref={navRef}>
          <ul className="main-nav__list">
            {navigation.map((item) => (
              <li
                key={item.to}
                className={`main-nav__item ${item.children ? 'has-children' : ''} ${openDropdown === item.to ? 'is-open' : ''}`}
                onMouseEnter={() => item.children && setOpenDropdown(item.to)}
                onMouseLeave={() => item.children && setOpenDropdown(null)}
              >
                <NavLink to={item.to} className={() => `main-nav__link ${isActive(item.to) ? 'is-active' : ''}`}>
                  {item.label}
                </NavLink>
                {item.children && (
                  <>
                    <button
                      type="button"
                      className="main-nav__toggle"
                      aria-expanded={openDropdown === item.to}
                      aria-label={t({ sr: `Prikaži podmeni: ${item.label}`, en: `Show ${item.label} submenu` })}
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenDropdown(openDropdown === item.to ? null : item.to);
                      }}
                    >
                      <Chevron />
                    </button>
                    <div className="dropdown">
                      <ul>
                        {item.children.map((c) => (
                          <li key={c.to}>
                            <NavLink to={c.to} end className="dropdown__link">
                              <span>{c.label}</span>
                              {c.note && <small>{c.note}</small>}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
          <LangSwitch />
          <Link to={to(lang, 'contact')} className="btn main-nav__cta">{contactLabel}</Link>
        </nav>

        {/* Burger button - visible on small screens only */}
        <button
          type="button"
          className="burger"
          aria-label={menuOpen ? t({ sr: 'Zatvori meni', en: 'Close menu' }) : t({ sr: 'Otvori meni', en: 'Open menu' })}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>

      {/* Mobile menu: accordion submenus; links are untabbable while the menu is closed */}
      <div id="mobile-menu" className="mobile-menu" aria-hidden={!menuOpen}>
        <div className="mobile-menu__inner container">
          <ul className="mobile-menu__list">
            <li><Link to={to(lang, 'home')} tabIndex={menuOpen ? 0 : -1}>{t({ sr: 'Početna', en: 'Home' })}</Link></li>
            {navigation.map((item) => (
              <li key={item.to} className={mobileSub === item.to ? 'is-open' : ''}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      tabIndex={menuOpen ? 0 : -1}
                      aria-expanded={mobileSub === item.to}
                      onClick={() => setMobileSub(mobileSub === item.to ? null : item.to)}
                    >
                      {item.label}
                      {mobileSub === item.to ? <Close className="mobile-menu__icon" /> : <Chevron className="mobile-menu__icon" />}
                    </button>
                    <ul className="mobile-menu__sub">
                      {item.children.map((c) => (
                        <li key={c.to}>
                          <Link to={c.to} tabIndex={menuOpen && mobileSub === item.to ? 0 : -1}>{c.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link to={item.to} tabIndex={menuOpen ? 0 : -1}>{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mobile-menu__bottom">
            <Link to={to(lang, 'contact')} className="btn btn--light mobile-menu__cta" tabIndex={menuOpen ? 0 : -1}>{contactLabel}</Link>
            <LangSwitch className="lang-switch--mobile" tabIndex={menuOpen ? 0 : -1} />
          </div>
        </div>
      </div>
    </header>
  );
}
