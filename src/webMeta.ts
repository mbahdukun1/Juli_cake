import { Platform } from 'react-native';
import { BRAND } from './config';
import { Lang, strings } from './i18n';
import { ICON_URI } from './logo';

export function applyWebMeta(lang: Lang) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;

  const t = strings(lang);
  const city = BRAND.address.split(',').pop()?.trim() ?? '';
  const TITLE = `${BRAND.name} — ${t.metaTitle} ${city}`.trim();
  const DESCRIPTION = t.metaDescription;

  document.title = TITLE;
  document.documentElement.lang = lang;

  setMeta('name', 'description', DESCRIPTION);
  setMeta('name', 'theme-color', '#A63D26');

  setMeta('property', 'og:type', 'website');
  setMeta('property', 'og:site_name', BRAND.name);
  setMeta('property', 'og:title', TITLE);
  setMeta('property', 'og:description', DESCRIPTION);
  setMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'id_ID');

  setMeta('name', 'twitter:card', 'summary');
  setMeta('name', 'twitter:title', TITLE);
  setMeta('name', 'twitter:description', DESCRIPTION);
}

export function applyFavicon() {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.type = 'image/svg+xml';
  link.href = ICON_URI;
}

function setMeta(keyAttr: 'name' | 'property', key: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${keyAttr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(keyAttr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}
