import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Updates document title, meta description, and Open Graph tags per route.
 */
export default function SeoHead({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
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

    updateMeta('meta[name="description"]', 'name', 'description', description);
    updateMeta('meta[property="og:title"]', 'property', 'og:title', title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateMeta(
      'meta[property="og:url"]',
      'property',
      'og:url',
      `${window.location.origin}${pathname}`
    );
  }, [title, description, pathname]);

  return null;
}
