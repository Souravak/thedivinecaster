import { useState } from 'react';

// Shows the thumbnail first. The YouTube player loads only when someone presses play.
export default function Video({ id, title }) {
  const [playing, setPlaying] = useState(false);
  return (
    <article className="video">
      <div className="video-frame">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" />
            <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg></span>
          </button>
        )}
      </div>
      <h3>{title}</h3>
    </article>
  );
}
