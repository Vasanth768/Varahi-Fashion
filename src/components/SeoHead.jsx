import { useEffect } from 'react';
import {
  ROUTE_SEO,
  GSC_VERIFICATION_CODE,
  getSiteUrl,
  buildStructuredData,
} from '../config/seo';
import { useSiteData } from '../context/SiteDataContext';

function upsertMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkTag(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead({
  routeKey = 'home',
  title,
  description,
  path,
  robots = 'index, follow, max-image-preview:large',
  ogImage,
  includeStructuredData = true,
}) {
  const { services } = useSiteData();
  const preset = ROUTE_SEO[routeKey] || ROUTE_SEO.home;
  const resolvedTitle = title || preset.title;
  const resolvedDescription = description || preset.description;
  const resolvedPath = path || preset.path;
  const resolvedRobots = preset.robots || robots;
  const resolvedOgImage = ogImage || preset.ogImage || '/images/varahi-fashion-social-preview.jpg';

  useEffect(() => {
    const siteUrl = getSiteUrl();
    const canonicalUrl = `${siteUrl}${resolvedPath === '/' ? '/' : resolvedPath}`;
    const fullOgImage = resolvedOgImage.startsWith('http')
      ? resolvedOgImage
      : `${siteUrl}${resolvedOgImage}`;

    document.title = resolvedTitle;

    upsertMetaTag('name', 'description', resolvedDescription);
    upsertMetaTag('name', 'robots', resolvedRobots);
    upsertLinkTag('canonical', canonicalUrl);

    if (GSC_VERIFICATION_CODE) {
      upsertMetaTag('name', 'google-site-verification', GSC_VERIFICATION_CODE);
    }

    // Open Graph metadata (Facebook & WhatsApp sharing)
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:site_name', 'Varahi Fashion');
    upsertMetaTag('property', 'og:locale', 'en_IN');
    upsertMetaTag('property', 'og:title', resolvedTitle);
    upsertMetaTag('property', 'og:description', resolvedDescription);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', fullOgImage);

    // Twitter Card metadata
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', resolvedTitle);
    upsertMetaTag('name', 'twitter:description', resolvedDescription);
    upsertMetaTag('name', 'twitter:image', fullOgImage);

    // JSON-LD Structured Data
    const existingScript = document.getElementById('varahi-jsonld');
    if (includeStructuredData && !resolvedRobots.includes('noindex')) {
      const schema = buildStructuredData({
        routeKey,
        pageTitle: resolvedTitle,
        pageDescription: resolvedDescription,
        path: resolvedPath,
        services,
      });
      const script = existingScript || document.createElement('script');
      script.id = 'varahi-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [
    routeKey,
    resolvedTitle,
    resolvedDescription,
    resolvedPath,
    resolvedRobots,
    resolvedOgImage,
    includeStructuredData,
    services,
  ]);

  return null;
}
