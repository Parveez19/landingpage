import { ReactNode } from 'react';

type SectionWrapperProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  children: ReactNode;
};

export function SectionWrapper({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  children
}: SectionWrapperProps) {
  return (
    <section id={id} className="section-shell">
      <div className="container">
        <div
          className="section-heading"
          style={
            align === 'center'
              ? { textAlign: 'center', alignItems: 'center' }
              : { textAlign: 'left', alignItems: 'flex-start' }
          }
        >
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          <h2 className="section-title">{title}</h2>
          {description && (
            <p className="section-description">{description}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

