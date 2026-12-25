import { useState } from 'react';
import { signIn } from '../lib/backend';

const messages = {
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
  'auth/network-request-failed': 'Could not reach the sign-in service. Check your connection.',
};

export default function SignIn({ title, intro, toEmail, onSignedIn }) {
  const [status, setStatus] = useState({ busy: false, error: '' });

  const submit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus({ busy: true, error: '' });
    try {
      const email = toEmail(String(form.get('username')).trim());
      if (!email) throw new Error('not-allowed');
      onSignedIn(await signIn(email, form.get('password')));
    } catch (error) {
      setStatus({ busy: false, error: messages[error.code] || 'That username and password did not work.' });
    }
  };

  return (
    <section className="wrap narrow page">
      <h1>{title}</h1>
      <p className="lead">{intro}</p>
      <form className="form" onSubmit={submit}>
        <label htmlFor="username">Username</label>
        <input id="username" name="username" autoComplete="username" autoCapitalize="none" spellCheck="false" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
        <div className="form-actions">
          <button className="button" disabled={status.busy}>{status.busy ? 'Signing in…' : 'Sign in'}</button>
          <button className="button quiet" type="reset" onClick={() => setStatus({ busy: false, error: '' })}>Reset</button>
        </div>
        <p className="form-note is-error" role="alert">{status.error}</p>
      </form>
    </section>
  );
}
