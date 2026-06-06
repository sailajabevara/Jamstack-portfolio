import React from 'react';
import { graphql, Link } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';
import { renderRichText } from 'gatsby-source-contentful/rich-text';
import Layout from '../components/Layout';
import SEO from '../components/SEO';
import useScrollDepth from '../hooks/useScrollDepth';

export default function BlogPostTemplate({ data }) {
  const { title, publishedAt, coverImage, body, slug, tags } = data.contentfulBlogPost;
  const siteUrl = data.site.siteMetadata.siteUrl;

  // Scroll depth tracking for GTM
  useScrollDepth();

  // REQ 6: Article schema on every blog post page
  const articleSchema = {
    '@context':    'https://schema.org',
    '@type':       'Article',
    headline:      title,
    datePublished: publishedAt,
    image:         coverImage ? coverImage.url : siteUrl + '/og-default.png',
    author: {
      '@type': 'Person',
      name:    'Your Full Name',
    },
    url: siteUrl + '/blog/' + slug,
  };

  return (
    <Layout>
      <SEO
        title={title}
        description={title + ' - read the full article'}
        image={coverImage?.url}
        jsonLd={articleSchema}
      />

      <article className="post">
        <header className="post__header container">
          <h1 className="post__title">{title}</h1>
          <time className="post__date" dateTime={publishedAt}>{publishedAt}</time>
          {tags && (
            <ul className="post__tags">
              {tags.map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>
          )}
        </header>

        {coverImage && (
          <div className="post__cover container">
            <GatsbyImage
              image={coverImage.gatsbyImageData}
              alt={title}
              className="post__cover-image"
            />
          </div>
        )}

        <div className="post__body container rich-text">
          {body && renderRichText(body)}
        </div>

        <footer className="post__footer container">
          <Link to="/blog" className="btn btn--outline">Back to Blog</Link>
        </footer>
      </article>
    </Layout>
  );
}

export const query = graphql`
  query BlogPostBySlug($slug: String!) {
    site {
      siteMetadata { siteUrl }
    }
    contentfulBlogPost(slug: { eq: $slug }) {
      title
      slug
      publishedAt(formatString: "MMMM DD, YYYY")
      tags
      coverImage {
        url
        gatsbyImageData(width: 1200, height: 630, cropFocus: CENTER)
      }
      body { raw }
    }
  }
`;
