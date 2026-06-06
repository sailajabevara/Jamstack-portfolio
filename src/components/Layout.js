import React from 'react';
import { Link } from 'gatsby';
import OutboundLink from './OutboundLink';
import '../styles/global.css';

export default function Layout({ children }) {
  return (
    <div className="site-wrapper">
      <header className="site-header">
        <nav className="nav-container">
          <Link to="/" className="nav-logo">&lt;YourName /&gt;</Link>
          <ul className="nav-links">
            <li><Link to="/"         activeClassName="active">Home</Link></li>
            <li><Link to="/projects" activeClassName="active">Projects</Link></li>
            <li><Link to="/blog"     activeClassName="active">Blog</Link></li>
            <li><Link to="/about"    activeClassName="active">About</Link></li>
          </ul>
        </nav>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <div className="footer-container">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Your Full Name. Built with Gatsby &amp; Contentful.
          </p>
          <div className="footer-links">
            <OutboundLink href="https://github.com/yourusername">GitHub</OutboundLink>
            <OutboundLink href="https://linkedin.com/in/yourusername">LinkedIn</OutboundLink>
            <OutboundLink href="https://twitter.com/yourusername">Twitter</OutboundLink>
          </div>
        </div>
      </footer>
    </div>
  );
}
