import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { EXPERIENCE_DATA, EXPERIENCE_HEADER } from '../../data/experience';
import './ExperienceSection.css';

export function ExperienceSection() {
  return (
    <section id="experiencia" className="experience container">
      <SectionHeader
        title={EXPERIENCE_HEADER.title}
        subtitle={EXPERIENCE_HEADER.subtitle}
      />

      <div className="experience__list">
        {EXPERIENCE_DATA.map((item) => (
          <article key={item.id} className="experience-card">
            <header className="experience-card__header">
              <div>
                <h3 className="experience-card__role">{item.role}</h3>
                <div className="experience-card__meta">
                  <span>{item.company}</span>
                  <span aria-hidden="true">·</span>
                  <span className="experience-card__location">
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="experience-card__period-group">
                {item.current && (
                  <span className="experience-card__badge">Actual</span>
                )}
                <span className="experience-card__period">{item.period}</span>
              </div>
            </header>

            <p className="experience-card__summary">{item.summary}</p>

            <ul className="experience-card__achievements">
              {item.achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="experience-card__achievement"
                >
                  <span
                    className="material-symbols-outlined experience-card__bullet"
                    aria-hidden="true"
                  >
                    arrow_right
                  </span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>

            <footer className="experience-card__stack">
              {item.stack.map((tech) => (
                <span key={tech} className="experience-card__tag">
                  {tech}
                </span>
              ))}
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}