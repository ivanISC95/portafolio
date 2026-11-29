import { ActionButton } from '../../components/ActionButton/ActionButton';
import { HERO_DATA, HERO_METRICS } from '../../data/hero';
import './HeroSection.css';

export function HeroSection() {
  return (
    <section id="inicio" className="hero container">
      <div className="hero__content">
        <div className="hero__badge">
          <span
            className="material-symbols-outlined hero__badge-icon"
            aria-hidden="true"
          >
            location_on
          </span>
          <span>{HERO_DATA.locationBadge}</span>
        </div>

        <h1 className="hero__title">{HERO_DATA.headline}</h1>

        <p className="hero__summary">{HERO_DATA.summary}</p>

        <div className="hero__actions">
          <ActionButton
            variant="primary"
            href={HERO_DATA.primaryCta.href}
            icon={HERO_DATA.primaryCta.icon}
          >
            {HERO_DATA.primaryCta.label}
          </ActionButton>

          <ActionButton
            variant="secondary"
            href={HERO_DATA.secondaryCta.href}
            icon={HERO_DATA.secondaryCta.icon}
          >
            {HERO_DATA.secondaryCta.label}
          </ActionButton>
        </div>
      </div>

      <div className="hero__metrics">
        {HERO_METRICS.map((metric) => (
          <article key={metric.id} className="metric-card">
            <span
              className={`metric-card__value metric-card__value--${metric.accent}`}
            >
              {metric.value}
            </span>
            <h2 className="metric-card__title">{metric.title}</h2>
            <p className="metric-card__description">{metric.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}