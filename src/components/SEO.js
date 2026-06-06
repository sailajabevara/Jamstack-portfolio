import React from 'react';
import { Helmet } from 'react-helmet';
import { useStaticQuery, graphql } from 'gatsby';

export default function SEO({ title, description, jsonLd, image }) {
  const { site } = useStaticQuery(graphql`
    query SiteMeta {
      site {
        siteMetadata {
          title
          description
          siteUrl
          author { name }
        }
      }
    }
  `);
  const meta      = site.siteMetadata;
  const pageTitle = title ? title + ' | ' + meta.title : meta.title;
  const pageDesc  = description || meta.description;

  return (
    <Helmet>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta name="description"        content={pageDesc} />
      <meta property="og:type"        content="website" />
      <meta property="og:title"       content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      {image && <meta property="og:image" content={image} />}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      {image && <meta name="twitter:image" content={image} />}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}
