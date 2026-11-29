import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { SKILLS_DATA, SKILLS_HEADER } from '../../data/skills';
import './SkillsSection.css';

export function SkillsSection() {
  return (
    <section id="habilidades" className="skills container">
      <SectionHeader
        title={SKILLS_HEADER.title}
        subtitle={SKILLS_HEADER.subtitle}
      />

      <div className="skills__grid">
        {SKILLS_DATA.map((group) => (
          <article key={group.id} className="skill-card">
            <header className="skill-card__header">
              <span
                className="material-symbols-outlined skill-card__icon"
                aria-hidden="true"
              >
                {group.icon}
              </span>
              <h3 className="skill-card__title">{group.category}</h3>
            </header>

            <div className="skill-card__list">
              {group.skills.map((skill) => (
                <span key={skill} className="skill-card__pill">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}