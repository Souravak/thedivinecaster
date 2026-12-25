import { useState } from 'react';
import { sendContact } from '../lib/backend';

export default function Contact() {
  const [status, setStatus] = useState('idle');

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await sendContact(form);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.warn('Contact form was not sent:', error?.status, error?.text || error?.message);
      setStatus('failed');
    }
  };

  return (
    <section className="wrap page split">
      <div>
        <h1>Let’s make something great</h1>
        <p className="lead">Have a collaboration idea, a business inquiry or a question? Send a message and I’ll get back to you.</p>
        <ul className="plain">
          <li>Brand partnerships and sponsorships</li>
          <li>Creative ideas and collaborations</li>
          <li>General questions and feedback</li>
        </ul>
      </div>
      <form className="form" onSubmit={submit}>
        <label htmlFor="name">Your name</label>
        <input id="name" name="your_name" autoComplete="name" required maxLength={100} />
        <label htmlFor="email">Email address</label>
        <input id="email" name="your_email" type="email" autoComplete="email" required maxLength={254} />
        <label htmlFor="message">Your message</label>
        <textarea id="message" name="message" rows="7" required maxLength={3000} />
        <div className="form-actions"><button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button></div>
        <p className={status === 'failed' ? 'form-note is-error' : 'form-note'} role="status">
          {status === 'sent' && 'Your message was sent. Thank you for reaching out!'}
          {status === 'failed' && <>Your message was not sent, and what you typed is still here. Try again, or message me on <a href="https://www.instagram.com/thedivinecaster" target="_blank" rel="noopener noreferrer">Instagram</a>.</>}
        </p>
      </form>
    </section>
  );
}
