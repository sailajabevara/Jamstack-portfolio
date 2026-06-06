import React from 'react';

// REQ 8: pushes outbound_link_click to window.dataLayer on click.
// Always carries data-testid="outbound-link" for automated tests.
export default function OutboundLink({ href, children, className, ...rest }) {
  const handleClick = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'outbound_link_click', link_url: href });
  };
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="outbound-link"
      onClick={handleClick}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
