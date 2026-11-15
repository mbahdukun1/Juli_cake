import { Linking } from 'react-native';
import { formatIDR, formatTotal } from './catalog';
import { WHATSAPP_NUMBER, BRAND } from './config';
import { localizeProduct, phrase, strings } from './i18n';
import type { CartLine } from './useCart';

export type OrderForm = {
  name: string;
  date: string;
  note: string;
};

export function buildOrderMessage(items: CartLine[], total: number, form: OrderForm): string {
  const t = strings();
  const rows = items.map((l, i) => {
    const name = localizeProduct(l.product).name;
    const priced = l.variant.price > 0;
    return (
      `${i + 1}. ${name} (${phrase(l.variant.label)})\n` +
      (priced
        ? `    ${l.qty} x ${formatIDR(l.variant.price)} = ${formatIDR(l.qty * l.variant.price)}`
        : `    ${l.qty} ${t.pcs} (${t.waAskPrice})`)
    );
  });

  const lines = [
    t.waGreeting(BRAND.name),
    t.waIntro,
    '',
    ...rows,
    '',
    `*${t.total.toUpperCase()}: ${formatTotal(total, items.some((l) => !(l.variant.price > 0)))}*`,
    '',
    `${t.waName}: ${form.name.trim() || '-'}`,
    `${t.waDate}: ${form.date.trim() || '-'}`,
    `${t.waNote}: ${form.note.trim() || '-'}`,
    '',
    t.waClosing,
  ];

  return lines.join('\n');
}

export function openWhatsAppOrder(items: CartLine[], total: number, form: OrderForm) {
  const text = encodeURIComponent(buildOrderMessage(items, total, form));
  return Linking.openURL(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`);
}

export function openWhatsAppChat(message = strings().waChat(BRAND.name)) {
  return Linking.openURL(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`);
}
