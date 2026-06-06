import React from 'react';
import { graphql } from 'gatsby';
import Layout from '../components/Layout';
import SEO from '../components/SEO';
import WorkExperienceItem from '../components/WorkExperienceItem';
import OutboundLink from '../components/OutboundLink';

export default function AboutPage({ data }) {
  const experiences = data.allContentfulWorkExperience.nodes;
  return (
    <Layout>
      <SEO title="About" description="Learn more about my background and experience." />

      <section className="section">
        <div className="container">
          <h1 className="page-title">About Me</h1>
          <div className="about-bio">
            <p>
              Hi! I am a full-stack developer passionate about building fast,
              accessible, and maintainable web applications. I specialize in
              React, Node.js, and cloud infrastructure.
            </p>
            <div className="about-links">
              <OutboundLink href="https://github.com/yourusername" className="btn btn--outline">
                GitHub
              </OutboundLink>
              <OutboundLink href="https://linkedin.com/in/yourusername" className="btn btn--outline">
                LinkedIn
              </OutboundLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section__title">Work Experience</h2>
          <div className="work-list">
            {experiences.map((exp) => (
              <WorkExperienceItem
                key={exp.id}
                company={exp.company}
                role={exp.role}
                startDate={exp.startDate}
                endDate={exp.endDate}
                achievements={exp.achievements}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const query = graphql`
  query AboutPageQuery {
    allContentfulWorkExperience(sort: { fields: [startDate], order: DESC }) {
      nodes {
        id
        company
        role
        startDate
        endDate
        achievements { raw }
      }
    }
  }
`;
