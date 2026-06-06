import React from 'react';
import { graphql, Link } from 'gatsby';
import Layout from '../components/Layout';
import SEO from '../components/SEO';
import ProjectCard from '../components/ProjectCard';

export default function HomePage({ data }) {
  const { site, allContentfulProject, allContentfulBlogPost } = data;
  const { siteUrl, author } = site.siteMetadata;

  // REQ 5: Person schema on homepage
  const personSchema = {
    '@context': 'https://schema.org',
    '@type':    'Person',
    name:       author.name,
    url:        siteUrl,
    jobTitle:   'Full Stack Developer',
    sameAs:     [author.github, author.linkedin, author.twitter].filter(Boolean),
  };

  return (
    <Layout>
      <SEO
        title="Full Stack Developer Portfolio"
        description={'Hi, I am ' + author.name + ' - a full-stack developer.'}
        jsonLd={personSchema}
      />

      <section className="hero">
        <div className="container hero__content">
          <p className="hero__greeting">Hello, I am</p>
          <h1 className="hero__name">{author.name}</h1>
          <p className="hero__tagline">Full Stack Developer</p>
          <div className="hero__cta">
            <Link to="/projects" className="btn btn--primary">View My Work</Link>
            <Link to="/about"    className="btn btn--outline">About Me</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Featured Projects</h2>
          <div className="projects-grid">
            {allContentfulProject.nodes.map((p) => (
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
          <div className="section__cta">
            <Link to="/projects" className="btn btn--outline">All Projects</Link>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section__title">Latest Posts</h2>
          <div className="blog-list">
            {allContentfulBlogPost.nodes.map((post) => (
              <article key={post.slug} className="blog-preview">
                <time className="blog-preview__date">{post.publishedAt}</time>
                <h3 className="blog-preview__title">
                  <Link to={'/blog/' + post.slug}>{post.title}</Link>
                </h3>
                {post.tags && (
                  <ul className="blog-preview__tags">
                    {post.tags.map((t) => <li key={t} className="tag">{t}</li>)}
                  </ul>
                )}
              </article>
            ))}
          </div>
          <div className="section__cta">
            <Link to="/blog" className="btn btn--outline">All Posts</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const query = graphql`
  query HomePageQuery {
    site {
      siteMetadata {
        siteUrl
        author { name github linkedin twitter }
      }
    }
    allContentfulProject(limit: 3, sort: { fields: [createdAt], order: DESC }) {
      nodes {
        title slug description tags
        screenshots { gatsbyImageData(width: 600, height: 400, cropFocus: CENTER) }
      }
    }
    allContentfulBlogPost(limit: 3, sort: { fields: [publishedAt], order: DESC }) {
      nodes {
        title slug
        publishedAt(formatString: "MMMM DD, YYYY")
        tags
      }
    }
  }
`;
