import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { PROJECTS_DATA, PROJECTS_HEADER } from '../../data/projects';
import './ProjectsSection.css';

export function ProjectsSection() {
  return (
    <section id="proyectos" className="projects container">
      <SectionHeader
        title={PROJECTS_HEADER.title}
        subtitle={PROJECTS_HEADER.subtitle}
      />

      <div className="projects__grid">
        {PROJECTS_DATA.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-card__body">
              <div className="project-card__media">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt ?? project.title}
                    className="project-card__image"
                    loading="lazy"
                    width={640}
                    height={224}
                  />
                ) : (
                  <div className="project-card__placeholder" aria-hidden="true">
                    <span className="material-symbols-outlined project-card__placeholder-icon">
                      {project.iconFallback}
                    </span>
                  </div>
                )}
              </div>

              <div className="project-card__info">
                <header>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__context">{project.clientContext}</p>
                </header>

                <p className="project-card__description">
                  {project.description}
                </p>

                {project.highlights.length > 0 && (
                  <ul className="project-card__highlights">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="project-card__highlight-item"
                      >
                        <span
                          className="material-symbols-outlined project-card__highlight-icon"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <footer className="project-card__footer">
              {project.tags.map((tag) => (
                <span key={tag} className="project-card__tag">
                  {tag}
                </span>
              ))}
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}