import React from 'react';
import { Link } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';

// REQ 9: pushes project_card_click to window.dataLayer on click.
// Link carries data-testid="project-card-link" for automated tests.
export default function ProjectCard({ title, slug, description, tags, thumbnail }) {
  const handleClick = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'project_card_click', project_name: title });
  };
  return (
    <article className="project-card">
      {thumbnail && (
        <div className="project-card__image">
          <GatsbyImage image={thumbnail} alt={title + ' screenshot'} />
        </div>
      )}
      <div className="project-card__body">
        <h2 className="project-card__title">{title}</h2>
        <p className="project-card__desc">{description}</p>
        {tags && (
          <ul className="project-card__tags">
            {tags.map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
        )}
        <Link
          to={'/projects/' + slug}
          className="btn btn--primary"
          data-testid="project-card-link"
          onClick={handleClick}
        >
          View Project
        </Link>
      </div>
    </article>
  );
}
