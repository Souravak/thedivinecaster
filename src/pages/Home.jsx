import { Link } from 'react-router-dom';
import large from '../assets/sourav-1000.webp';
import small from '../assets/sourav-560.webp';
import tdc from '../assets/images/profile-picture.jpg';
import dg from '../assets/images/profile-picture-dg.jpg';
import srv from '../assets/images/srv.webp';
import music from '../assets/images/music-heart.webp';
import support from '../assets/images/pc-support.webp';
import garage from '../assets/images/mamante-garage.webp';
import vandi from '../assets/images/vandi-pranthan.webp';
import lokam from '../assets/images/tech-lokam.webp';
import facts from '../assets/images/facts-in-frames.webp';
import Video from '../components/Video';
import { resolveImage } from '../lib/products';
import { loadVideos } from '../lib/videos';
import { useRemote } from '../lib/useRemote';

const channels = [
  { name: 'TheDIVINEcasteR', about: 'Tech and everyday finds', url: 'https://www.youtube.com/thedivinecaster', image: tdc },
  { name: 'DIVINES GAMING', about: 'Gaming and play', url: 'https://www.youtube.com/@divinesgaming', image: dg },
];

const moreChannels = [
  { name: 'SRV Travel Vlogs', about: 'Rides, roads and travel', url: 'https://www.youtube.com/@srvtravelvlogs', image: srv },
  { name: 'MUSIC HEART', about: 'Bass-boosted remixes', url: 'https://www.youtube.com/@musicheart-dvn', image: music },
  { name: 'DIVINES PC SUPPORT', about: 'Help with computer problems', url: 'https://www.youtube.com/@divinespcsupport3960', image: support },
];

const aiChannels = [
  { name: 'Mamante Garage', about: 'Car tips and facts in Malayalam', url: 'https://www.youtube.com/@MamanteGarage', image: garage },
  { name: 'Vandi Pranthan Kerala', about: 'Imaginary vehicles and wild what-ifs', url: 'https://www.youtube.com/@KLVandiPranthan', image: vandi },
  { name: 'Tech Lokam Daily', about: 'Daily tech news in Malayalam', url: 'https://www.youtube.com/@techlokamdaily', image: lokam },
  { name: 'Facts in Frames', about: 'Surprising facts about your brain and body', url: 'https://www.youtube.com/channel/UC9Lz_yi387Kna6C24C1_y2w', image: facts },
];

const projects = [
  { name: 'Phoenix Movie Box', about: 'A self-hosted movie streaming platform. Movies are stored on and streamed directly from my home server.', url: 'https://movies.phoenixserver.space', action: 'Open Movie Box' },
  { name: 'YouTube Video/Audio Downloader', about: 'A simple, easy-to-use tool for downloading YouTube videos and music with just a link.', url: 'https://yt.phoenixserver.space', action: 'Open the downloader' },
];

const shelf = ['rog-strix-g15', 'Axxis-helmet-eagle-sv', 'dji-gimbal-om-4-se', 'boya-m1-pro-microphone'].map(resolveImage).filter(Boolean);
const outside = { target: '_blank', rel: 'noopener noreferrer' };

function ChannelList({ className, items }) {
  return (
    <ul className={className}>
      {items.map((c) => (
        <li key={c.name}>
          <a href={c.url} {...outside}>
            <img src={c.image} alt="" width="176" height="176" loading="lazy" />
            <span className="channel-name">{c.name}</span>
            <span className="channel-about">{c.about}</span>
            <span className="channel-action">Watch on YouTube</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const { data } = useRemote('videos', loadVideos);
  // One from each channel first, so a single channel does not fill the row.
  const lists = (data || []).map((c) => c.videos);
  const picks = [0, 1, 2].flatMap((i) => lists.map((v) => v[i])).filter(Boolean).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-panel" aria-hidden="true" />
        <div className="wrap hero-row">
          <div className="hero-copy">
            <h1>Curiosity takes many forms.</h1>
            <p className="lead">I’m Sourav, the creator behind TheDIVINEcasteR. I make videos about tech, gaming, travel and more from Kerala, India, and run a family of AI-made channels too.</p>
            <div className="actions">
              <a className="button" href="#channels">See my channels</a>
              <Link className="button quiet" to="/contact">Work with me</Link>
            </div>
          </div>
          <img className="hero-photo" src={large} srcSet={`${small} 560w, ${large} 1000w`} sizes="(max-width: 760px) 92vw, 52vw" width="1000" height="880" alt="Sourav, wearing clear-framed glasses and a black hoodie" fetchPriority="high" />
        </div>
      </section>

      <section className="wrap section" id="channels">
        <h2>Pick your passion</h2>
        <ChannelList className="channels" items={channels} />
        <ChannelList className="more-channels" items={moreChannels} />
        <div className="ai-channels">
          <h2>My AI channels</h2>
          <p className="lead">Short videos made with AI, from garage talk to flying buses.</p>
          <ChannelList className="more-channels four" items={aiChannels} />
        </div>
      </section>

      {picks.length > 0 && (
        <section className="wrap section">
          <div className="section-head"><h2>Start watching</h2><Link to="/trending">All trending videos</Link></div>
          <div className="videos">{picks.map((v) => <Video key={v.id} {...v} />)}</div>
        </section>
      )}

      <section className="band">
        <div className="wrap band-row">
          <div>
            <h2>The TDC Store</h2>
            <p>Gadgets, gaming gear and bike accessories, each with a link to buy it.</p>
            <Link className="button" to="/store">Browse the store</Link>
          </div>
          <div className="shelf" aria-hidden="true">{shelf.map((src) => <img key={src} src={src} alt="" loading="lazy" width="300" height="300" />)}</div>
        </div>
      </section>

      <section className="wrap section" id="projects">
        <h2>Things I’ve been building on the web</h2>
        <div className="projects">
          {projects.map((p) => (
            <article key={p.url}>
              <h3>{p.name}</h3>
              <p>{p.about}</p>
              <a href={p.url} {...outside}>{p.action}</a>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section closing">
        <h2>Have an idea? Let’s create something together.</h2>
        <p className="lead">Partnerships, collaborations and conversations are always welcome.</p>
        <Link className="button" to="/contact">Get in touch</Link>
      </section>
    </>
  );
}
