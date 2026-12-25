import { useMemo, useState } from 'react';
import { readAll } from '../lib/backend';
import { bundledProducts, fromFirestore, isListed, rupees } from '../lib/products';
import { useRemote } from '../lib/useRemote';

const sorters = {
  name: (a, b) => a.name.localeCompare(b.name),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

export default function Store() {
  const { status, data } = useRemote('products', () => readAll('products'));
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name');
  const [broken, setBroken] = useState([]);

  const products = useMemo(() => {
    const all = data?.length ? fromFirestore(data) : bundledProducts;
    const words = search.trim().toLowerCase().split(/\s+/);
    return all
      .filter((p) => isListed(p) && !broken.includes(p.id) && words.every((w) => p.name.toLowerCase().includes(w)))
      .sort(sorters[sort]);
  }, [data, search, sort, broken]);

  return (
    <section className="wrap page">
      <h1>TDC Store</h1>
      <p className="lead">Each link opens the seller’s page. Check the price there, as it may have changed.</p>
      <div className="tools">
        <label>Search<input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Helmet, mouse, charger" /></label>
        <label>Sort by
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name">Name</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
        <p role="status">{status === 'loading' ? 'Loading…' : `${products.length} ${products.length === 1 ? 'product' : 'products'}`}</p>
      </div>
      {status === 'error' && <p className="notice">The latest list could not be loaded, so this is a saved copy.</p>}
      {status !== 'loading' && (
        <ul className="products">
          {products.map((p) => (
            <li key={p.id}>
              <a href={p.link} target="_blank" rel="noopener noreferrer">
                <img src={p.image} alt="" width="300" height="300" loading="lazy" onError={() => setBroken((b) => [...b, p.id])} />
                <h2>{p.name}</h2>
                <p>{p.price > 0 && <strong>{rupees(p.price)}</strong>}{p.mrp > 0 && <s><span className="sr">MRP </span>{rupees(p.mrp)}</s>}</p>
                <span className="product-action">View product</span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {status !== 'loading' && !products.length && <p className="notice">No products match “{search}”. <button type="button" className="link" onClick={() => setSearch('')}>Clear the search</button></p>}
    </section>
  );
}
