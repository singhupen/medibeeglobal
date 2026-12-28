import type { Metadata } from 'next';
import PartnerHospitals from '@/components/PartnerHospitals';
import JsonLd from '@/components/JsonLd';
import { SITE_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Partner Hospitals in India for Cambodian Patients — Medibeeglobal Network',
  description:
    'View Medibeeglobal partner hospitals across India: Medanta, Gleneagles, Apollo, Fortis, Max, HCG, Kokilaben, Artemis, Park Hospital Gurugram, Manipal Hospital Gurugram, Rainbow Children\u2019s, and Wockhardt. Accredited hospitals with international patient care departments.',
  keywords: [
    'partner hospitals India Cambodia',
    'JCI accredited hospitals India',
    'Apollo Hospital India Cambodia',
    'Fortis Healthcare Cambodia patients',
    'Medanta hospital Cambodia',
    'Max Hospital India Cambodia',
    'Park Hospital Gurugram',
    'Manipal Hospital Gurugram',
    'Kokilaben hospital India',
    'HCG cancer hospital India',
    'Rainbow Children hospital India',
    'Gleneagles hospital India Cambodia',
    'international patient hospital India',
  ],
  alternates: {
    canonical: '/hospitals',
  },
  openGraph: {
    title: 'Partner Hospitals in India for Cambodian Patients — Medibeeglobal Network',
    description:
      'Medibeeglobal partners with 12+ accredited hospitals across India: Apollo, Fortis, Medanta, Max, Artemis, Park Hospital, Manipal Hospital, Kokilaben, HCG, Gleneagles, Rainbow, and Wockhardt.',
    url: '/hospitals',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Partner Hospitals India Medibeeglobal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Partner Hospitals in India for Cambodian Patients — Medibeeglobal Network',
    description:
      '12+ accredited partner hospitals in India for Cambodian patients: Apollo, Fortis, Medanta, Max, Park Hospital, Manipal Hospital, and more.',
    images: ['/og-image.png'],
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Hospitals', item: `${SITE_URL}/hospitals` },
  ],
};

export default function HospitalsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50/50">
        <PartnerHospitals />
      </div>
    </>
  );
}
