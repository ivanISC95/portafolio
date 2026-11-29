import { useState } from 'react';
import { ActionButton } from '../../components/ActionButton/ActionButton';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../data/navigation';
import './ContactSection.css';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <section id="contacto" className="contact container">
        <div className="contact__card">
          <div className="contact__top">
            <div>
              <h2 className="contact__title">¿Construimos algo escalable?</h2>
              <p className="contact__subtitle">
                {CONTACT_INFO.availability} desde {CONTACT_INFO.location}.
                Escríbeme para colaboraciones técnicas, arquitecturas cloud o
                vacantes de ingeniería de software.
              </p>
            </div>

            <div className="contact__actions">
              <ActionButton
                variant="primary"
                href={`mailto:${CONTACT_INFO.email}`}
                icon="mail"
              >
                Enviar correo
              </ActionButton>

              <ActionButton
                variant="secondary"
                icon={copied ? 'check' : 'content_copy'}
                onClick={handleCopyEmail}
              >
                {copied ? 'Correo copiado' : 'Copiar correo'}
              </ActionButton>
            </div>
          </div>

          <div className="contact__channels">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.id === 'email' ? undefined : '_blank'}
                rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                className="contact-channel"
              >
                <span
                  className="material-symbols-outlined contact-channel__icon"
                  aria-hidden="true"
                >
                  {link.icon}
                </span>
                <div>
                  <span className="contact-channel__label">{link.label}</span>
                  <span className="contact-channel__value">{link.handle}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>
            © {currentYear} José Iván Pérez Ugalde · Ingeniería en Sistemas
            Computacionales
          </span>
          <span>React + Vite + Zustand · CSS Puro</span>
        </div>
      </footer>
    </>
  );
}