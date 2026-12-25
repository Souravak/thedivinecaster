import { Link } from 'react-router-dom';

export function NotFound({ bare = false }) {
  return (
    <div>
      <h1>404</h1>
      <p className="lead">The page you are looking for is not available.</p>
      {!bare && <Link className="button" to="/">Go to the home page</Link>}
    </div>
  );
}

export function Maintenance() {
  return (
    <main className="wrap status-page">
      <div>
        <h1>Website under maintenance</h1>
        <p className="lead">We are working on the website. Please check back later, and thank you for your patience.</p>
        <a className="button" href="https://www.youtube.com/thedivinecaster" target="_blank" rel="noopener noreferrer">Watch my videos on YouTube</a>
      </div>
    </main>
  );
}
