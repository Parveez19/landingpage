type TestimonialCardProps = {
  name: string;
  location: string;
  quote: string;
  meta?: string;
};

export function TestimonialCard({
  name,
  location,
  quote,
  meta
}: TestimonialCardProps) {
  return (
    <article className="card" style={{ padding: '1.5rem 1.6rem' }}>
      <div className="stack-md">
        <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: '999px',
              background:
                'radial-gradient(circle at 30% 20%, #f6f1e8, #d7c9b5)',
              flexShrink: 0
            }}
          />
          <div className="stack-sm">
            <p
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.7,
                color: '#40362d'
              }}
            >
              “{quote}”
            </p>
            <div className="stack-sm" style={{ marginTop: '0.3rem' }}>
              <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{name}</p>
              <p className="text-muted" style={{ fontSize: '0.8rem' }}>
                {location}
              </p>
            </div>
          </div>
        </div>
        {meta && (
          <p
            className="text-muted"
            style={{ fontSize: '0.78rem', marginTop: '0.15rem' }}
          >
            {meta}
          </p>
        )}
      </div>
    </article>
  );
}

