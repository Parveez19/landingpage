import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Luxury Interior Designers in Bangalore | Prestige Dream Decor',
  description:
    'Prestige Dream Decor is a Bangalore interior design studio specialising in luxury residential interiors, modular kitchen design, villa interiors, and turnkey interior solutions—designed with clarity, delivered with precision.',
  keywords: [
    'luxury interior design Bangalore',
    'interior designers in Bangalore',
    'residential interior design Bangalore',
    'modular kitchen design Bangalore',
    'villa interior design Bangalore',
    'turnkey interior solutions Bangalore',
    'home interior design Bangalore'
  ],
  openGraph: {
    title: 'Luxury Interior Designers in Bangalore | Prestige Dream Decor',
    description:
      'Luxury residential interiors, modular kitchens, villa interiors, and turnkey execution in Bangalore—designed around how you live.',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

