// Single source of truth for company information used across the site.
export const company = {
  name: 'Mobi World Trading',
  tagline: 'Software Trading & Technology Solutions',
  domain: 'mobiworldtrading.com',
  url: 'https://mobiworldtrading.com',
  phone: '+974 7474 1600',
  phoneHref: 'tel:+97474741600',
  hrEmail: 'Hr@mobiworldtrading.com',
  hrEmailHref: 'mailto:Hr@mobiworldtrading.com',
  address: {
    line1: 'Mobi World Trading',
    line2: 'Building 24, 109 Street,',
    line3: 'Doha, Qatar',
    street: 'Building 24, 109 Street',
    city: 'Doha',
    country: 'QA',
  },
  logo: '/images/logo.png',
  logoWhite: '/images/logo-white.png',
  ogImage: '/images/og-image.png',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Products & Services', href: '/products-services/' },
  { label: 'Contact Us', href: '/contact/' },
];

export interface Category {
  id: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  items: string[];
}

export const categories: Category[] = [
  {
    id: 'erp-business-software',
    title: 'ERP & Business Software',
    summary:
      'Business management software for finance, inventory and day-to-day operations, supplied and licensed to match your requirements.',
    image: '/images/cat-erp.svg',
    alt: 'Illustration of linked business modules representing ERP and accounting software',
    items: [
      'ERP software licensing and supply',
      'Accounting software',
      'Inventory management software',
      'Business management applications',
      'Software selection assistance',
    ],
  },
  {
    id: 'security-software',
    title: 'Security Software',
    summary:
      'Security software and subscriptions to help protect business computers, data and users, with support for licence renewals.',
    image: '/images/cat-security.svg',
    alt: 'Illustration of a shield over a laptop representing security software',
    items: [
      'Antivirus software',
      'Endpoint security applications',
      'Business cybersecurity software',
      'Security software subscriptions',
      'Licence renewal assistance',
    ],
  },
  {
    id: 'productivity-software-licensing',
    title: 'Productivity Software & Licensing',
    summary:
      'Everyday office, collaboration and subscription-based applications, with help activating and renewing your licences.',
    image: '/images/cat-productivity.svg',
    alt: 'Illustration of documents and a calendar representing productivity software',
    items: [
      'Office productivity applications',
      'Business collaboration software',
      'Software licences',
      'Subscription-based software',
      'Software activation and renewal assistance',
    ],
  },
  {
    id: 'business-email-cloud',
    title: 'Business Email & Cloud Services',
    summary:
      'Professional business email and cloud-based application subscriptions, with assistance setting up your subscriptions.',
    image: '/images/cat-email.svg',
    alt: 'Illustration of an envelope and cloud representing business email and cloud services',
    items: [
      'Professional business email subscriptions',
      'Cloud-based business applications',
      'Domain-related services',
      'Business software subscriptions',
      'Subscription configuration assistance',
    ],
  },
  {
    id: 'procurement-support',
    title: 'Software Procurement & Support',
    summary:
      'Help sourcing the right software products and licences, plus ongoing assistance with renewals, activation and customer support.',
    image: '/images/cat-procurement.svg',
    alt: 'Illustration of a checklist and licence key representing software procurement and support',
    items: [
      'Software product sourcing',
      'Licence procurement',
      'Software selection assistance',
      'Subscription and licence renewals',
      'Software activation and customer support',
    ],
  },
];
