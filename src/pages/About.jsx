import Icon from '../components/Icon';
import { profiles } from '../data/profiles';
import { readAll } from '../lib/backend';
import { useRemote } from '../lib/useRemote';

export default function About() {
  const { status, data } = useRemote('data', () => readAll('data'));
  const counts = Object.fromEntries((data || []).map((d) => [d.id, d.data]));

  return (
    <section className="wrap page">
      <h1>Find me everywhere</h1>
      <p className="lead">I’m Sourav, a video creator from Kerala, India. TheDIVINEcasteR is tech talks, unboxing and reviews. DIVINES GAMING is where I play. I also run channels for travel, music and computer help, plus four made with AI.</p>
      <ul className="profiles">
        {profiles.map((p) => (
          <li key={p.key}>
            <div className="profile-id">
              <Icon icon={p.icon} />
              <div><h2>{p.name}</h2><p>{p.handle}</p></div>
            </div>
            {p.stats && (
              <dl>
                {Object.entries(p.stats).map(([field, label]) => (
                  <div key={field}><dt>{label}</dt><dd>{counts[p.key]?.[field] ?? '–'}</dd></div>
                ))}
              </dl>
            )}
            <a className="button quiet" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.action}: ${p.handle} on ${p.name}`}>{p.action}</a>
            {p.note && <p className="profile-note">{p.note}</p>}
          </li>
        ))}
      </ul>
      <p className="muted" role="status">
        {status === 'error' ? 'The counts could not be loaded right now. The links still work.' : 'I update these counts by hand, so the live numbers may differ.'}
      </p>
    </section>
  );
}
