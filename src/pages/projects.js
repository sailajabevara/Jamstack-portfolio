import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/Layout';
import SEO from '../components/SEO';
import ProjectCard from '../components/ProjectCard';

export default function ProjectsPage({ data }) {
  const projects = data.allContentfulProject.nodes;
  return (
    <Layout>
      <SEO title="Projects" description="A showcase of my development projects." />
      <section className="section">
        <div className="container">
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">Things I have built and shipped.</p>
          <div className="projects-grid">
            {projects.map((p) => (
              <ProjectCard
                key={p.slug}
                title={p.title}
                slug={p.slug}
                description={p.description}
                tags={p.tags}
                thumbnail={p.screenshots?.[0]?.gatsbyImageData}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const query = graphql`
  query ProjectsPageQuery {
    allContentfulProject(sort: { fields: [createdAt], order: DESC }) {
      nodes {
        title slug description tags
        screenshots { gatsbyImageData(width: 600, height: 400, cropFocus: CENTER) }
      }
    }
  }
`;
