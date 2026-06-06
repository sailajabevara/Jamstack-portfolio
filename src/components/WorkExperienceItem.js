import React from 'react';
import { renderRichText } from 'gatsby-source-contentful/rich-text';

const fmt = (d) =>
  d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long' }) : 'Present';

export default function WorkExperienceItem({ company, role, startDate, endDate, achievements }) {
  return (
    <article className="work-item">
      <header className="work-item__header">
        <h3 className="work-item__role">{role}</h3>
        <p  className="work-item__company">{company}</p>
        <time className="work-item__dates">{fmt(startDate)} to {fmt(endDate)}</time>
      </header>
      <div className="work-item__achievements">
        {achievements && renderRichText(achievements)}
      </div>
    </article>
  );
}
