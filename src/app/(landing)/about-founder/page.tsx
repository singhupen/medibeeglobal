import type { Metadata } from 'next';
import AboutFounderClient from './_AboutFounderPage';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/config';
import { foundersData } from '@/data/founder';

export const metadata: Metadata = {
  title: 'About Founder — Leadership & Vision | Medibeeglobal',
  description:
    'Meet the founder behind Medibeeglobal. Learn about our leadership vision, background, and commitment to transparent Cambodia-to-India cross-border medical care.',
  keywords: [
    'Medibeeglobal founder',
    'about founder Medibeeglobal',
    'Cambodia India medical tourism leadership',
    'Medibeeglobal CEO',
    'healthcare coordination Cambodia',
  ],
  alternates: {
    canonical: '/about-founder',
  },
  openGraph: {
    title: 'About Founder — Leadership & Vision | Medibeeglobal',
    description:
      'Meet the leadership behind Medibeeglobal and connect directly for transparent cross-border healthcare coordination.',
    url: '/about-founder',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'About Founder - Medibeeglobal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Founder — Leadership & Vision | Medibeeglobal',
    description:
      'Meet the leadership behind Medibeeglobal and connect directly for transparent cross-border healthcare coordination.',
    images: ['/og-image.png'],
  },
};

export default function AboutFounderPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'About Founder', item: `${SITE_URL}/about-founder` },
    ],
  };

  const peopleJsonLd =
    foundersData.length > 0
      ? {
          '@context': 'https://schema.org',
          '@graph': foundersData.map((founder) => ({
            '@type': 'Person',
            name: founder.name,
            jobTitle: founder.role,
            description: founder.shortBio,
            worksFor: {
              '@type': 'Organization',
              name: 'Medibeeglobal',
              url: SITE_URL,
            },
            ...(founder.contact?.email ? { email: founder.contact.email } : {}),
            ...(founder.contact?.phone ? { telephone: founder.contact.phone } : {}),
            ...(founder.image ? { image: `${SITE_URL}${founder.image}` } : {}),
          })),
        }
      : null;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {peopleJsonLd && <JsonLd data={peopleJsonLd} />}
      <AboutFounderClient />
    </>
  );
}
