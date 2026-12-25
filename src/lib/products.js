import bundled from '../data/products.json';

const photos = import.meta.glob('../assets/products/*.webp', { eager: true, query: '?url', import: 'default' });
const stem = (file) => file.split('/').pop().replace(/\.(webp|jpe?g|png)$/i, '').toLowerCase();
const byStem = Object.fromEntries(Object.entries(photos).map(([path, url]) => [stem(path), url]));
const publicFiles = new Set(__PUBLIC_PRODUCTS__);

export function resolveImage(img) {
  const raw = String(img || '').trim();
  if (/^https:\/\//.test(raw)) return raw;
  const file = raw.split('/').pop();
  if (publicFiles.has(file)) return `${import.meta.env.BASE_URL}products/${encodeURIComponent(file)}`;
  return byStem[stem(raw)] || null;
}

// Prices were typed by hand: "1,21,990", "1199" and "1.999" all have to work.
export function toAmount(value) {
  const text = String(value ?? '').replace(/[^\d.,]/g, '').replace(/,/g, '').replace(/\.(?=\d{3}$)/, '');
  return Number(text) || 0;
}

export const rupees = (amount) => `₹${amount.toLocaleString('en-IN')}`;

const prepare = (id, p) => {
  const price = toAmount(p.newPrice);
  const mrp = toAmount(p.oldPrice);
  return {
    id,
    name: String(p.name || '').trim(),
    link: /^https?:\/\//.test(p.myLink || '') ? p.myLink : null,
    image: resolveImage(p.img),
    price,
    mrp: mrp > price ? mrp : 0,
  };
};

export const bundledProducts = bundled.map((p) => prepare(`bundled-${p.img}`, p));
export const fromFirestore = (docs) => docs.map((d) => prepare(d.id, d.data));
export const isListed = (p) => Boolean(p.name && p.link && p.image);
