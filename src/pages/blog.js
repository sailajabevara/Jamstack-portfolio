import React from 'react';
import { graphql, Link } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';
import Layout from '../components/Layout';
import SEO from '../components/SEO';

export default function BlogPage({ data }) {
  const posts = data.allContentfulBlogPost.nodes;
  return (
    <Layout>
      <SEO title="Blog" description="Articles about web development and engineering." />
      <section className="section">
        <div className="container">
          <h1 className="page-title">Blog</h1>
          <p className="page-subtitle">Thoughts on code, architecture, and the web.</p>
          <div className="blog-grid">
            {posts.map((post) => (
              <article key={post.slug} className="blog-card">
                {post.coverImage && (
                  <Link to={'/blog/' + post.slug} className="blog-card__image-link">
                    <GatsbyImage
                      image={post.coverImage.gatsbyImageData}
                      alt={post.title}
                      className="blog-card__image"
                    />
                  </Link>
                )}
                <div className="blog-card__body">
                  <time className="blog-card__date">{post.publishedAt}</time>
                  <h2 className="blog-card__title">
                    <Link to={'/blog/' + post.slug}>{post.title}</Link>
                  </h2>
                  {post.tags && (
                    <ul className="blog-card__tags">
                      {post.tags.map((t) => <li key={t} className="tag">{t}</li>)}
                    </ul>
                  )}
                  <Link to={'/blog/' + post.slug} className="btn btn--outline btn--sm">
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const query = graphql`
  query BlogPageQuery {
    allContentfulBlogPost(sort: { fields: [publishedAt], order: DESC }) {
      nodes {
        title slug
        publishedAt(formatString: "MMMM DD, YYYY")
        tags
        coverImage { gatsbyImageData(width: 800, height: 450, cropFocus: CENTER) }
      }
    }
  }
`;
