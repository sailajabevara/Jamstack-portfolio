const path = require('path');

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions;

  // Blog Posts
  const blogResult = await graphql(`
    query {
      allContentfulBlogPost {
        nodes { slug }
      }
    }
  `);
  if (blogResult.errors) {
    reporter.panicOnBuild('Error loading blog posts', blogResult.errors);
    return;
  }
  blogResult.data.allContentfulBlogPost.nodes.forEach(({ slug }) => {
    createPage({
      path: `/blog/${slug}`,
      component: path.resolve('./src/templates/blog-post.js'),
      context: { slug },
    });
  });

  // Projects
  const projResult = await graphql(`
    query {
      allContentfulProject {
        nodes { slug }
      }
    }
  `);
  if (projResult.errors) {
    reporter.panicOnBuild('Error loading projects', projResult.errors);
    return;
  }
  projResult.data.allContentfulProject.nodes.forEach(({ slug }) => {
    createPage({
      path: `/projects/${slug}`,
      component: path.resolve('./src/templates/project.js'),
      context: { slug },
    });
  });
};
