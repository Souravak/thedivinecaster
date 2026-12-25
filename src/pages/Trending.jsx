import Video from '../components/Video';
import { loadVideos } from '../lib/videos';
import { useRemote } from '../lib/useRemote';

export default function Trending() {
  const { status, data } = useRemote('videos', loadVideos);
  const channels = (data || []).filter((c) => c.videos.length || c.url);

  return (
    <section className="wrap page">
      <h1>Trending videos</h1>
      {status === 'loading' && <p className="lead" role="status">Loading videos…</p>}
      {(status === 'error' || (status === 'ready' && !channels.length)) && (
        <p className="lead">No videos to show right now. <a href="https://www.youtube.com/thedivinecaster" target="_blank" rel="noopener noreferrer">Watch on YouTube instead</a>.</p>
      )}
      {channels.map((c) => (
        <section className="trend" key={c.flag}>
          <div className="section-head">
            <h2>{c.name}</h2>
            {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer">Open the channel</a>}
          </div>
          {c.videos.length
            ? <div className="videos">{c.videos.map((v) => <Video key={v.id} {...v} />)}</div>
            : <p className="muted">No public videos are listed here right now. The channel has the latest.</p>}
        </section>
      ))}
    </section>
  );
}
