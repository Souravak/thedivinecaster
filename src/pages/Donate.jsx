import { useState } from 'react';
import { coffee } from '../data/profiles';

const codes = import.meta.glob('../assets/donate/*.png', { eager: true, query: '?url', import: 'default' });
const amounts = ['5', '10', '50', '100', '500', '2000', '5000', '10000', '25000', 'Other'];
const label = (a) => (a === 'Other' ? 'Any amount' : `₹${Number(a).toLocaleString('en-IN')}`);

export default function Donate() {
  const [amount, setAmount] = useState('500');
  return (
    <section className="wrap page donate">
      <div>
        <h1>Donate for a cause</h1>
        <p className="lead">Pick an amount, then scan the code with any UPI app. The payment goes to Sourav A K, so check that name before you pay.</p>
        <fieldset className="amounts">
          <legend>Amount</legend>
          {amounts.map((a) => (
            <label key={a}><input type="radio" name="amount" value={a} checked={amount === a} onChange={() => setAmount(a)} /><span>{label(a)}</span></label>
          ))}
        </fieldset>
        <p className="muted">Outside India? <a href={coffee.url} target="_blank" rel="noopener noreferrer">Buy me a coffee</a> instead.</p>
      </div>
      <figure className="qr">
        <img src={codes[`../assets/donate/qr${amount}.png`]} width="593" height="594" alt={`UPI QR code to pay Sourav A K, ${label(amount).toLowerCase()}`} />
        <figcaption aria-live="polite">{amount === 'Other' ? 'Enter any amount in your UPI app' : `Pays ${label(amount)}`}</figcaption>
      </figure>
    </section>
  );
}
