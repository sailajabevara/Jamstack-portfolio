import React from 'react';
import { graphql, Link } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';
import Layout from '../components/Layout';
import SEO from '../components/SEO';
import OutboundLink from '../components/OutboundLink';

export default function ProjectTemplate({ data }) {
  const { title, description, screenshots, tags, githubUrl, liveUrl, slug } =
    data.contentfulProject;
  const siteUrl = data.site.siteMetadata.siteUrl;

  // REQ 7: CreativeWork schema on every project page
  const creativeWorkSchema = {
    '@context':  'https://schema.org',
    '@type':     'CreativeWork',
    name:        title,
    description: description,
    url:         siteUrl + '/projects/' + slug,
  };

  return (
    <Layout>
      <SEO
        title={title}
        description={description}
        image={screenshots?.[0]?.url}
        jsonLd={creativeWorkSchema}
      />

      <article className="project-page">
        <header className="project-page__header container">
          <h1 className="project-page__title">{title}</h1>
          {tags && (
            <ul className="project-page__tags">
              {tags.map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>
          )}
          <div className="project-page__links">
            {githubUrl && (
              <OutboundLink href={githubUrl} className="btn btn--outline">
                View on GitHub
              </OutboundLink>
            )}
            {liveUrl && (
              <OutboundLink href={liveUrl} className="btn btn--primary">
                Live Demo
              </OutboundLink>
            )}
          </div>
        </header>

        <section className="project-page__desc container">
          <p>{description}</p>
        </section>

        {screenshots && screenshots.length > 0 && (
          <section className="project-page__screenshots container">
            <h2>Screenshots</h2>
            <div className="screenshots-grid">
              {screenshots.map((img, i) => (
                <GatsbyImage
                  key={i}
                  image={img.gatsbyImageData}
                  alt={title + ' screenshot ' + (i + 1)}
                  className="screenshot"
                />
              ))}
            </div>
          </section>
        )}

        <footer className="project-page__footer container">
          <Link to="/projects" className="btn btn--outline">Back to Projects</Link>
        </footer>
      </article>
    </Layout>
  );
}

export const query = graphql`
  query ProjectBySlug($slug: String!) {
    site {
      siteMetadata { siteUrl }
    }
    contentfulProject(slug: { eq: $slug }) {
      title
      slug
      description
      tags
      githubUrl
      liveUrl
      screenshots {
        url
        gatsbyImageData(width: 1200)
      }
    }
  }
`;
