import { useEffect } from 'react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { ActionButton } from '../ActionButton/ActionButton';
import './Navbar.css';

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

interface NavbarProps {
  brandInitials?: string;
  brandName: string;
  items: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function Navbar({
  brandInitials = 'JI',
  brandName,
  items,
  ctaLabel = 'Hablemos',
  ctaHref = '#contacto',
}: NavbarProps) {
  // const theme = usePortfolioStore((state) => state.theme);
  // const toggleTheme = usePortfolioStore((state) => state.toggleTheme);
  const isMobileMenuOpen = usePortfolioStore((state) => state.isMobileMenuOpen);
  const toggleMobileMenu = usePortfolioStore((state) => state.toggleMobileMenu);
  const closeMobileMenu = usePortfolioStore((state) => state.closeMobileMenu);
  const activeSection = usePortfolioStore((state) => state.activeSection);
  const setActiveSection = usePortfolioStore((state) => state.setActiveSection);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen, closeMobileMenu]);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    closeMobileMenu();
  };

  return (
    <header className="site-header">
      <div className="navbar__inner">
        <a
          href="#inicio"
          className="navbar__brand"
          onClick={() => handleNavClick('inicio')}
        >
          <span className="navbar__avatar">{brandInitials}</span>
          <span className="navbar__name">{brandName}</span>
        </a>

        <nav aria-label="Navegación principal" className="navbar__nav-desktop">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => handleNavClick(item.id)}
              className={`navbar__link ${
                activeSection === item.id ? 'navbar__link--active' : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          {/* <ActionButton
            variant="icon"
            icon={theme === 'dark' ? 'light_mode' : 'dark_mode'}
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Activar modo claro' : 'Activar modo nocturno'
            }
            title="Cambiar entre modo claro y nocturno"
          /> */}

          <ActionButton
            variant="primary"
            href={ctaHref}
            onClick={() => handleNavClick('contacto')}
          >
            {ctaLabel}
          </ActionButton>

          <ActionButton
            variant="icon"
            icon={isMobileMenuOpen ? 'close' : 'menu'}
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="navbar__burger"
          />
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navegación móvil"
          className="navbar__mobile-menu"
        >
          <ul className="navbar__mobile-list">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`navbar__mobile-link ${
                    activeSection === item.id ? 'navbar__mobile-link--active' : ''
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}