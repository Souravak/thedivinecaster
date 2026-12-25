import { useCallback, useEffect, useState } from 'react';
import SignIn from '../components/SignIn';
import { addVideo, readAll, readDoc, signOut, updateFields, writeDoc } from '../lib/backend';
import { fromFirestore, isListed, toAmount } from '../lib/products';
import { channels } from '../lib/videos';
import { youtubeId } from '../lib/youtube';
import { forget } from '../lib/useRemote';

// One panel: runs its save, then reports the real result next to the button.
function Panel({ title, note, action = 'Save', onSave, onReset, children }) {
  const [state, setState] = useState({ busy: false, text: '', error: false });
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setState({ busy: true, text: '', error: false });
    try {
      setState({ busy: false, text: await onSave(form), error: false });
    } catch (error) {
      const text = error.code === 'permission-denied' ? 'Firebase refused this change. Check the Firestore rules for this account.' : error.message;
      setState({ busy: false, text, error: true });
    }
  };
  return (
    <form className="panel form" onSubmit={submit}>
      <h2>{title}</h2>
      {note && <p className="muted">{note}</p>}
      {children}
      <div className="form-actions">
        <button className="button" disabled={state.busy}>{state.busy ? 'Saving…' : action}</button>
        {onReset && <button type="button" className="button quiet" onClick={() => { onReset(); setState({ busy: false, text: '', error: false }); }}>Undo changes</button>}
      </div>
      <p className={state.error ? 'form-note is-error' : 'form-note'} role="status">{state.text}</p>
    </form>
  );
}

function StatusPanel({ saved, onSaved }) {
  const [value, setValue] = useState(saved);
  const save = async () => {
    const minutes = Number(value.duration);
    if (!(minutes > 0)) throw new Error('Enter a sign-out time of at least 1 minute.');
    // Keep the type already stored, text or number.
    const next = { ...value, duration: typeof saved.duration === 'number' ? minutes : String(minutes) };
    await updateFields('controller', 'status', next);
    forget('status'); onSaved(next);
    return 'Saved.';
  };
  return (
    <Panel title="Site status" onSave={save} onReset={() => setValue(saved)}>
      <label>Site is<select value={value.run} onChange={(e) => setValue({ ...value, run: e.target.value })}><option value="online">Online</option><option value="offline">Offline, shows the maintenance page</option><option value="404">Showing a 404 page</option></select></label>
      <label>Private data signs out after (minutes)<input type="number" min="1" value={value.duration} onChange={(e) => setValue({ ...value, duration: e.target.value })} /></label>
    </Panel>
  );
}

function CountsPanel({ saved, onSaved }) {
  const [value, setValue] = useState(saved);
  const save = async () => {
    const changed = Object.keys(value).filter((k) => Object.keys(value[k]).some((f) => value[k][f] !== saved[k]?.[f]));
    if (!changed.length) return 'Nothing has changed.';
    for (const key of changed) await updateFields('data', key, value[key]);
    forget('data'); onSaved(value);
    return `Saved ${changed.join(', ')}.`;
  };
  return (
    <Panel title="Profile counts" action="Save changes" onSave={save} onReset={() => setValue(saved)}>
      {Object.entries(value).map(([key, fields]) => (
        <fieldset key={key} className="counts"><legend>{key}</legend>
          {Object.keys(fields).sort().map((f) => <label key={f}>{f}<input value={fields[f]} onChange={(e) => setValue({ ...value, [key]: { ...fields, [f]: e.target.value } })} /></label>)}
        </fieldset>
      ))}
    </Panel>
  );
}

function TrendingPanel({ saved, onSaved }) {
  const [value, setValue] = useState(saved);
  const save = async () => {
    const next = Object.fromEntries(channels.map((c) => [c.flag, value[c.flag] === true]));
    await writeDoc('controller', 'trending_controller', next);
    forget('videos'); onSaved(next);
    return 'Saved.';
  };
  return (
    <Panel title="Channels on the Trending page" onSave={save} onReset={() => setValue(saved)}>
      {channels.map((c) => <label className="check" key={c.flag}><input type="checkbox" checked={value[c.flag] === true} onChange={(e) => setValue({ ...value, [c.flag]: e.target.checked })} />{c.name}</label>)}
    </Panel>
  );
}

const addVideoLink = async (form) => {
  const { channel, link } = Object.fromEntries(new FormData(form));
  if (!youtubeId(link)) throw new Error('That is not a YouTube video link.');
  const number = await addVideo(channel, link.trim());
  forget('videos'); form.reset();
  return `Added as number ${number}.`;
};

const addProduct = async (form) => {
  const p = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
  if (p.img.includes('/') || !/\.(webp|jpe?g|png)$/i.test(p.img)) throw new Error('Enter only the photo’s file name, such as helmet.webp.');
  if (!toAmount(p.newPrice)) throw new Error('Enter the selling price as a number.');
  if (await readDoc('products', p.img)) throw new Error('A product already uses that photo name. Choose another name.');
  await writeDoc('products', p.img, p);
  forget('products'); form.reset();
  return 'Added. It appears in the Store once its photo is deployed.';
};

const importLinks = async (form) => {
  let items;
  try { ({ items } = JSON.parse(await new FormData(form).get('file').text())); } catch { throw new Error('That file could not be read as JSON.'); }
  if (!Array.isArray(items) || !items.length || !items.every((i) => i.title && /^https:\/\//.test(i.link))) throw new Error('Every item needs a title and an https link.');
  if (!(await isPrivateLocked())) throw new Error('Not imported: Firestore still lets anyone read this location. Publish firestore.rules first.');
  await writeDoc('private-data', 'links', { items });
  form.reset();
  return `Imported ${items.length} links.`;
};

// Asks Firestore as a signed-out visitor. Anything but a refusal means the links would be public.
async function isPrivateLocked() {
  const res = await fetch('https://firestore.googleapis.com/v1/projects/thedivinecaster-877cc/databases/(default)/documents/private-data/links');
  return res.status === 403;
}

function Dashboard({ onSignOut }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([readAll('controller'), readAll('data'), readAll('products')]).then(([controller, counts, products]) => {
      const get = (id) => controller.find((d) => d.id === id)?.data;
      setData({
        status: get('status') || { run: 'online', duration: '5' },
        trending: get('trending_controller') || {},
        counts: Object.fromEntries(counts.map((d) => [d.id, d.data])),
        hidden: fromFirestore(products).filter((p) => !isListed(p)),
      });
    }, (e) => setError(e.message));
  }, []);

  return (
    <section className="wrap page">
      <div className="section-head"><h1>Admin</h1><button type="button" className="button quiet" onClick={onSignOut}>Sign out</button></div>
      {error && <p className="notice" role="alert">Could not load the current settings: {error}</p>}
      {!data && !error && <p role="status">Loading…</p>}
      {data && (
        <div className="panels">
          <StatusPanel saved={data.status} onSaved={(status) => setData((d) => ({ ...d, status }))} />
          <TrendingPanel saved={data.trending} onSaved={(trending) => setData((d) => ({ ...d, trending }))} />
          <Panel title="Add a video" action="Add video" onSave={addVideoLink}>
            <label>Channel<select name="channel" required defaultValue=""><option value="" disabled>Choose a channel</option>{channels.map((c) => <option key={c.doc} value={c.doc}>{c.name}</option>)}</select></label>
            <label>YouTube link<input name="link" type="url" required /></label>
          </Panel>
          <Panel title="Add a product" note="Put the photo in public/products and deploy, then enter its file name here." action="Add product" onSave={addProduct}>
            <label>Name<input name="name" required /></label>
            <label>MRP<input name="oldPrice" inputMode="decimal" required /></label>
            <label>Selling price<input name="newPrice" inputMode="decimal" required /></label>
            <label>Purchase link<input name="myLink" type="url" required /></label>
            <label>Photo file name<input name="img" required placeholder="helmet.webp" /></label>
          </Panel>
          <Panel title="Private links" note="Replaces the list on the Private data page with a JSON file from your computer." action="Import file" onSave={importLinks}>
            <label>File<input name="file" type="file" accept="application/json,.json" required /></label>
          </Panel>
          <div className="panel">
            <h2>Products not shown in the Store</h2>
            {data.hidden.length ? <><p className="muted">Each needs its photo in public/products, or a working link.</p><ul className="plain">{data.hidden.map((p) => <li key={p.id}>{p.name}: {p.image ? 'no link' : p.id}</li>)}</ul></> : <p className="muted">Every product is showing.</p>}
          </div>
          <CountsPanel saved={data.counts} onSaved={(counts) => setData((d) => ({ ...d, counts }))} />
        </div>
      )}
    </section>
  );
}

export default function Admin() {
  const [signedIn, setSignedIn] = useState(false);
  const close = useCallback(() => { setSignedIn(false); signOut().catch(() => {}); }, []);
  useEffect(() => () => { signOut().catch(() => {}); }, []);
  if (!signedIn) {
    return <SignIn title="Admin" intro="Sign in to update the site." toEmail={(u) => (u === 'admin' ? 'admin@thedivinecaster.com' : null)} onSignedIn={() => setSignedIn(true)} />;
  }
  return <Dashboard onSignOut={close} />;
}
