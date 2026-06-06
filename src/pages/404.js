import React from 'react';
import { Link } from 'gatsby';
import Layout from '../components/Layout';
import SEO from '../components/SEO';

export default function NotFoundPage() {
  return (
    <Layout>
      <SEO title="404 Not Found" />
      <section className="section">
        <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h1 style={{ fontSize: '6rem', margin: 0 }}>404</h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>
            Page not found.
          </p>
          <Link to="/" className="btn btn--primary">Go Home</Link>
        </div>
      </section>
    </Layout>
  );
}
