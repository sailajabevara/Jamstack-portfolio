require('dotenv').config({ path: '.env' });

module.exports = {
  siteMetadata: {
    title: 'My Developer Portfolio',
    description: 'Full-stack developer portfolio and blog.',
    siteUrl: process.env.GATSBY_SITE_URL || 'https://example.com',
    author: {
      name: 'Your Full Name',
      github: 'https://github.com/yourusername',
      linkedin: 'https://linkedin.com/in/yourusername',
      twitter: 'https://twitter.com/yourusername',
    },
  },
  plugins: [
    'gatsby-plugin-react-helmet',
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    'gatsby-plugin-sitemap',
    {
      resolve: 'gatsby-source-contentful',
      options: {
        spaceId:     process.env.CONTENTFUL_SPACE_ID,
        accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
        host: process.env.CONTENTFUL_HOST || 'cdn.contentful.com',
      },
    },
    {
      resolve: 'gatsby-plugin-google-tagmanager',
      options: {
        id: process.env.GATSBY_GTM_ID,
        includeInDevelopment: false,
        defaultDataLayer: { platform: 'gatsby' },
        routeChangeEventName: 'gatsby-route-change',
        enableWebVitalsTracking: true,
      },
    },
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'My Developer Portfolio',
        short_name: 'Portfolio',
        start_url: '/',
        background_color: '#0F172A',
        theme_color: '#6366F1',
        display: 'minimal-ui',
        icon: 'src/images/favicon.png',
      },
    },
  ],
};
