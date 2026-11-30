import { WHATSAPP_NUMBER } from './whatsapp.js';

export const DEFAULT_PROD_URL = 'https://varahi-fashion.netlify.app';
export const GOOGLE_REVIEW_URL = 'https://g.page/r/Ca74KVLwyNcaECE/review';
export const GOOGLE_MAPS_GUDIMANGALAM_URL =
  'https://www.google.com/maps/search/?api=1&query=Varahi+Fashion+Gudimangalam+Tamil+Nadu';
export const GSC_VERIFICATION_CODE = import.meta.env?.VITE_GSC_VERIFICATION?.trim() || '';

export function getSiteUrl() {
  const envUrl = import.meta.env?.VITE_SITE_URL?.trim();
  if (envUrl) {
    return envUrl.replace(/\/+$/, '');
  }
  if (
    typeof window !== 'undefined' &&
    window.location?.origin &&
    !window.location.hostname.includes('localhost') &&
    !window.location.hostname.includes('127.0.0.1')
  ) {
    return window.location.origin.replace(/\/+$/, '');
  }
  return DEFAULT_PROD_URL;
}

export const IMAGE_DIMENSIONS = {
  '/images/varahi-logo.png': { width: 1536, height: 1024 },
  '/images/varahi-fashion-social-preview.jpg': { width: 1376, height: 768 },
  '/images/varahi-fashion-designer-blouse-hero.webp': { width: 1376, height: 768 },
  '/images/varahi-fashion-tailoring-craftsmanship.webp': { width: 1200, height: 896 },
  '/images/aari-zardosi-embroidery-detail.webp': { width: 1200, height: 896 },
  '/images/custom-tailoring-boutique-atelier.webp': { width: 1200, height: 896 },
  '/images/bridal-blouse-aari-zardosi-design.webp': { width: 896, height: 1200 },
  '/images/traditional-anarkali-chudidar-outfit.webp': { width: 896, height: 1200 },
  '/images/designer-silk-blouse-collection.webp': { width: 896, height: 1200 },
  '/images/saree-styling-designer-blouse.webp': { width: 896, height: 1200 },
  '/images/services/normal-blouse-stitching.webp': { width: 1200, height: 896 },
  '/images/services/lining-blouse-stitching.webp': { width: 1024, height: 1024 },
  '/images/services/petten-blouse-stitching.webp': { width: 896, height: 1200 },
  '/images/services/chudithar-set-with-lining.webp': { width: 896, height: 1200 },
  '/images/services/maxi-dress-with-lining.webp': { width: 896, height: 1200 },
  '/images/services/pattu-pavadai-sattai-with-lining.webp': { width: 896, height: 1200 },
  '/images/services/aari-work-blouse-design.webp': { width: 1200, height: 896 },
  '/images/services/embroidery-blouse-design.webp': { width: 1200, height: 896 },
  '/images/services/saree-pre-pleating-box-folding.webp': { width: 1024, height: 1024 },
  '/images/services/blouse-garment-alteration-work.webp': { width: 1200, height: 896 },
};

export function getImageDimensions(src) {
  return IMAGE_DIMENSIONS[src] || { width: 1200, height: 900 };
}

export const ROUTE_SEO = {
  home: {
    path: '/',
    title: 'Varahi Fashion | Designer Blouse & Tailoring in Gudimangalam',
    description:
      'Discover Varahi Fashion for designer blouse stitching, bridal blouse designs, Aari work, embroidery, churidar stitching, saree pre-pleating and custom tailoring in Gudimangalam.',
    breadcrumbName: 'Home',
    ogImage: '/images/varahi-fashion-social-preview.jpg',
  },
  about: {
    path: '/about',
    title: 'About Varahi Fashion | Tailoring Boutique in Gudimangalam',
    description:
      'Learn about Varahi Fashion tailoring in Gudimangalam — personalised designer blouse stitching, bridal blouse tailoring, comfortable linings, and refined hand finishing.',
    breadcrumbName: 'About',
    ogImage: '/images/varahi-fashion-social-preview.jpg',
  },
  services: {
    path: '/services',
    title: 'Blouse Stitching, Aari Work & Tailoring Prices | Varahi Fashion Gudimangalam',
    description:
      'Explore Varahi Fashion blouse stitching and tailoring prices in Gudimangalam: Normal Blouse, Lining Blouse, Petten Blouse, Chudithar, Maxi Dress, Pattu Pavadai Sattai, Aari Work, Embroidery, Saree Pre-Pleating, and Alterations.',
    breadcrumbName: 'Services',
    ogImage: '/images/varahi-fashion-social-preview.jpg',
  },
  designs: {
    path: '/designs',
    title: 'Designer Blouse & Bridal Designs Gallery | Varahi Fashion Gudimangalam',
    description:
      'Browse designer blouse collections, bridal Aari work blouses, saree styling, traditional chudidars, and embroidery inspiration crafted at Varahi Fashion in Gudimangalam.',
    breadcrumbName: 'Our Designs',
    ogImage: '/images/varahi-fashion-social-preview.jpg',
  },
  contact: {
    path: '/contact',
    title: 'Contact Varahi Fashion Gudimangalam | Tailoring Shop & WhatsApp Booking',
    description:
      'Contact Varahi Fashion tailoring shop in Gudimangalam on WhatsApp at +91 63836 06847 for designer blouse stitching, bridal tailoring, Aari work, and appointments.',
    breadcrumbName: 'Contact',
    ogImage: '/images/varahi-fashion-social-preview.jpg',
  },
  admin: {
    path: '/admin',
    title: 'Admin Studio | Varahi Fashion',
    description: 'Internal content management dashboard for Varahi Fashion.',
    robots: 'noindex, nofollow',
    breadcrumbName: 'Admin',
  },
  notFound: {
    path: '/404',
    title: 'Page Not Found | Varahi Fashion Gudimangalam',
    description:
      'The requested page could not be found. Return to Varahi Fashion in Gudimangalam for designer blouse stitching and custom tailoring.',
    robots: 'noindex, nofollow',
    breadcrumbName: 'Not Found',
  },
};

export function buildStructuredData({ routeKey = 'home', pageTitle, pageDescription, path = '/', services = [] }) {
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}${path === '/' ? '/' : path}`;
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const businessId = `${siteUrl}/#localbusiness`;
  const webpageId = `${canonicalUrl}#webpage`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${siteUrl}/`,
    },
  ];

  if (path !== '/' && ROUTE_SEO[routeKey]) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: ROUTE_SEO[routeKey].breadcrumbName,
      item: canonicalUrl,
    });
  }

  const graph = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: 'Varahi Fashion',
      url: `${siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/varahi-logo.png`,
        width: 1536,
        height: 1024,
      },
      telephone: `+${WHATSAPP_NUMBER}`,
      sameAs: [GOOGLE_REVIEW_URL],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${siteUrl}/`,
      name: 'Varahi Fashion',
      description: ROUTE_SEO.home.description,
      publisher: { '@id': orgId },
      inLanguage: 'en-IN',
    },
    {
      '@type': ['ClothingStore', 'LocalBusiness'],
      '@id': businessId,
      name: 'Varahi Fashion',
      url: `${siteUrl}/`,
      image: `${siteUrl}/images/varahi-fashion-designer-blouse-hero.webp`,
      logo: `${siteUrl}/images/varahi-logo.png`,
      telephone: `+${WHATSAPP_NUMBER}`,
      description:
        'Varahi Fashion is an Indian fashion boutique and tailoring studio in Gudimangalam offering designer blouse stitching, bridal blouse tailoring, Aari work, embroidery, chudithar stitching, saree pre-pleating, and alterations.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Gudimangalam',
        addressRegion: 'Tamil Nadu',
        addressCountry: 'IN',
      },
      areaServed: {
        '@type': 'Place',
        name: 'Gudimangalam, Tamil Nadu, India',
      },
      knowsAbout: [
        'Varahi Fashion tailoring',
        'Designer blouse stitching',
        'Bridal blouse stitching',
        'Aari work blouse',
        'Embroidery blouse',
        'Chudithar stitching',
        'Maxi dress stitching',
        'Pattu pavadai stitching',
        'Saree pre-pleating',
        'Blouse alteration',
      ],
      sameAs: [GOOGLE_REVIEW_URL],
      parentOrganization: { '@id': orgId },
    },
    {
      '@type': 'WebPage',
      '@id': webpageId,
      url: canonicalUrl,
      name: pageTitle,
      description: pageDescription,
      isPartOf: { '@id': websiteId },
      about: { '@id': businessId },
      breadcrumb: { '@id': breadcrumbId },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: breadcrumbItems,
    },
  ];

  if (routeKey === 'services' || routeKey === 'home') {
    const activeServices = (services || []).filter((s) => s.is_active !== false);
    const serviceList = activeServices.length
      ? activeServices
      : [
          { title: 'Normal Blouse', price_label: '₹170' },
          { title: 'Lining Blouse', price_label: '₹280' },
          { title: 'Petten Blouse', price_label: 'Starting from ₹400 to ₹700 (Without lining)' },
          { title: 'Chudithar Set with Lining', price_label: '₹550' },
          { title: 'Maxi Dress with Lining', price_label: 'Starting from ₹700' },
          { title: 'Pattu Pavadai Sattai with Lining', price_label: '₹700' },
          { title: 'Aari Work Design', price_label: 'Starting from ₹1,200 | Stitching Charge — ₹600' },
          { title: 'Embroidery Design', price_label: 'Starting from ₹600 | Stitching Charge — ₹400 (Without lining)' },
          { title: 'Saree Pre-Pleating & Box Folding', price_label: '₹250' },
          { title: 'Alteration Work', price_label: 'All alteration works available' },
        ];

    serviceList.forEach((svc, idx) => {
      graph.push({
        '@type': 'Service',
        '@id': `${siteUrl}/services#service-${idx + 1}`,
        name: svc.title,
        serviceType: svc.title,
        description: svc.secondary_price_label
          ? `${svc.title} — ${svc.price_label}; ${svc.secondary_price_label}`
          : `${svc.title} — ${svc.price_label || 'Custom tailoring service'}`,
        provider: { '@id': businessId },
        areaServed: {
          '@type': 'Place',
          name: 'Gudimangalam, Tamil Nadu, India',
        },
      });
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
