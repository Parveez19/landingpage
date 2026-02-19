import { ReactNode } from 'react';

type CTABlockProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryAction: ReactNode;
  secondaryAction?: ReactNode;
};

export function CTABlock({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction
}: CTABlockProps) {
  return (
    <section className="section-shell">
      <div className="container">
        <div
          className="card"
          style={{
            padding: '1.9rem 1.8rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}
        >
          <div className="stack-sm">
            {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
            <h2 className="section-title" style={{ fontSize: '1.6rem' }}>
              {title}
            </h2>
            {description && (
              <p className="section-description">{description}</p>
            )}
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.8rem'
            }}
          >
            {primaryAction}
            {secondaryAction}
          </div>
        </div>
      </div>
    </section>
  );
}

