import Image, { StaticImageData } from 'next/image';

type ServiceCardProps = {
  image: StaticImageData | string;
  title: string;
  description: string;
  alt?: string;
};

export function ServiceCard({
  image,
  title,
  description,
  alt
}: ServiceCardProps) {
  // Generate SEO-optimized alt text if not provided
  const imageAlt =
    alt ||
    `${title} - Luxury interior design in Bangalore by Prestige Dream Decor`;

  return (
    <article className="card stack-md">
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '4 / 3',
          overflow: 'hidden',
          borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0'
        }}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 900px) 30vw, 100vw"
          style={{ objectFit: 'cover' }}
          quality={85}
        />
      </div>
      <div style={{ padding: '1.25rem 1.4rem 1.4rem' }} className="stack-sm">
        <h3 style={{ fontSize: '1.05rem', letterSpacing: '-0.01em' }}>
          {title}
        </h3>
        <p className="text-muted" style={{ fontSize: '0.9rem' }}>
          {description}
        </p>
      </div>
    </article>
  );
}

