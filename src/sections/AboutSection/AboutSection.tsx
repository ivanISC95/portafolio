import { ABOUT_DATA } from '../../data/about';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="sobre-mi" className="about container">
      <div className="about__grid">
        <article className="about__profile-card">
          <div className="about__card-body">
            <div className="about__heading-row">
              <span
                className="material-symbols-outlined about__heading-icon--primary"
                aria-hidden="true"
              >
                {ABOUT_DATA.profileIcon}
              </span>
              <h2 className="about__heading">{ABOUT_DATA.profileTitle}</h2>
            </div>

            <p className="about__text">{ABOUT_DATA.description}</p>
          </div>

          <div className="about__chips">
            {ABOUT_DATA.specialties.map((item) => (
              <span key={item.id} className="about__chip">
                <span
                  className="material-symbols-outlined about__chip-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </article>

        <article className="about__education-card">
          <div className="about__card-body">
            <div className="about__heading-row">
              <span
                className="material-symbols-outlined about__heading-icon--secondary"
                aria-hidden="true"
              >
                {ABOUT_DATA.education.icon}
              </span>
              <h2 className="about__heading">
                {ABOUT_DATA.education.sectionTitle}
              </h2>
            </div>

            <div className="about__degree-group">
              <h3 className="about__degree">{ABOUT_DATA.education.degree}</h3>
              <p className="about__institution">
                {ABOUT_DATA.education.institution}
              </p>
            </div>
          </div>

          <div className="about__period-wrap">
            <span className="about__period">{ABOUT_DATA.education.period}</span>
          </div>
        </article>
      </div>
    </section>
  );
}