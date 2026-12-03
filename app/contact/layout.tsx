import type { Metadata } from 'next';
import { BUSINESS, ldJson, pageMetadata, webPageJsonLd, breadcrumbJsonLd } from '../lib/site';

const description = `Contact RemovePest for pest control in Mumbai. Call or WhatsApp ${BUSINESS.phoneDisplay} (24/7), email ${BUSINESS.email}, or visit us in Bandra West. Free inspection.`;

export const metadata: Metadata = pageMetadata({
  title: 'Contact RemovePest – Book Pest Control in Mumbai (24/7)',
  description,
  path: '/contact',
  keywords: ['contact pest control Mumbai', 'book pest control', 'pest control phone number Mumbai', 'pest control Bandra West'],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const contactPage = {
    ...webPageJsonLd({ path: '/contact', name: 'Contact RemovePest', description }),
    '@type': 'ContactPage',
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(contactPage)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]))}
      />
      {children}
    </>
  );
}
