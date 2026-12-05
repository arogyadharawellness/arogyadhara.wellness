import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SITE_INFO } from '../data/siteInfo';

/**
 * Updates document title, canonical URL, meta description, robots,
 * Open Graph, and Twitter Card tags per route.
 */
export default function SeoHead({
  title,
  description,
  image = '/images/hero-wellness.jpg',
  noindex = false,
}) {
  const { pathname } = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    const baseUrl = SITE_INFO.siteUrl || window.location.origin;
    const cleanPath = pathname === '/' ? '/' : pathname;
    const currentUrl = `${baseUrl}${cleanPath}`;
    const imageUrl = image.startsWith('http') ? image : `${baseUrl}${image}`;

    if (title) {
      document.title = title;
    }

    const updateMeta = (selector, attrName, attrVal, content) => {
      if (!content) return;
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrVal);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    updateMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow'
    );
    updateMeta('meta[name="description"]', 'name', 'description', description);

    updateMeta('meta[property="og:title"]', 'property', 'og:title', title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateMeta('meta[property="og:url"]', 'property', 'og:url', currentUrl);
    updateMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    updateMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      lang === 'hi' ? 'hi_IN' : 'en_IN'
    );

    updateMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    updateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
  }, [title, description, image, noindex, pathname, lang]);

  return null;
}
