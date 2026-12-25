import { Link } from 'react-router-dom';
import Icon from './Icon';
import { coffee, profiles } from '../data/profiles';
import { readDoc } from '../lib/backend';
import { useRemote } from '../lib/useRemote';

const socials = [...profiles.filter((p) => p.key === 'youtubetdc' || p.name !== 'YouTube'), coffee];

export default function Footer() {
  const { data } = useRemote('version', () => readDoc('version-current', 'current-version'));
  return (
    <footer className="footer">
      <div className="wrap">
        <ul className="socials">
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}><Icon icon={s.icon} /></a>
            </li>
          ))}
        </ul>
        <nav className="footer-nav" aria-label="More pages">
          <Link to="/trending">Trending videos</Link>
          <Link to="/donate">Donate</Link>
          <Link to="/data">Private data</Link>
          <Link to="/admin">Admin</Link>
        </nav>
        <p className="footer-note">© {new Date().getFullYear()} Sourav, Kerala, India{data?.version ? `. Version ${data.version}` : ''}</p>
      </div>
    </footer>
  );
}
