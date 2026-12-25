import { useCallback, useEffect, useMemo, useState } from 'react';
import SignIn from '../components/SignIn';
import { readDoc, signOut } from '../lib/backend';

const sorters = {
  id: (a, b) => a.id - b.id,
  title: (a, b) => a.title.localeCompare(b.title),
  priority: (a, b) => ['high', 'medium', 'low'].indexOf(a.priority) - ['high', 'medium', 'low'].indexOf(b.priority),
};

function Timer({ minutes, onEnd }) {
  const [end] = useState(() => Date.now() + minutes * 60000);
  const [left, setLeft] = useState(minutes * 60);
  useEffect(() => {
    // Reads the clock instead of counting ticks, so a sleeping tab still signs out on time.
    const tick = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(seconds);
      if (!seconds) { clearInterval(tick); onEnd(); }
    }, 500);
    return () => clearInterval(tick);
  }, [end, onEnd]);
  return <p className="timer" role="timer">Signing out in {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>;
}

export default function PrivateData() {
  const [session, setSession] = useState(null);
  const [sort, setSort] = useState('id');

  const open = async () => {
    const [links, controller] = await Promise.all([
      readDoc('private-data', 'links').catch(() => 'denied'),
      readDoc('controller', 'status').catch(() => null),
    ]);
    setSession({ links, minutes: Number(controller?.duration) || 1 });
  };
  const close = useCallback(() => { setSession(null); signOut().catch(() => {}); }, []);
  useEffect(() => () => { signOut().catch(() => {}); }, []);

  const items = useMemo(() => [...(session?.links?.items || [])].filter((i) => /^https:\/\//.test(i.link)).sort(sorters[sort]), [session, sort]);

  if (!session) {
    return <SignIn title="Private data" intro="Sign in with your username and password." toEmail={(u) => (u.includes('@') ? u : `${u}@gmail.com`)} onSignedIn={open} />;
  }
  return (
    <section className="wrap page">
      <div className="section-head"><h1>Private data</h1><button type="button" className="button quiet" onClick={close}>Sign out</button></div>
      <Timer minutes={session.minutes} onEnd={close} />
      {items.length > 0 && (
        <>
          <div className="tools"><label>Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="id">ID</option><option value="title">Name</option><option value="priority">Priority</option></select>
          </label></div>
          <ul className="links">{items.map((i) => <li key={i.id}><a href={i.link} target="_blank" rel="noopener noreferrer">{i.title}<span>{i.priority}</span></a></li>)}</ul>
        </>
      )}
      {!items.length && <p className="notice">{session.links === 'denied' ? 'This account is not allowed to see the private links.' : 'No private links have been added yet. An admin can import them from the Admin page.'}</p>}
    </section>
  );
}
