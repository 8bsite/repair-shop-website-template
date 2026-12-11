'use client';

import { useState, type FormEvent } from 'react';

const OK = 'Thanks. We will confirm your slot by text or email within the hour.';
const ERROR = 'Please add your name and a phone number or email so we can confirm.';

/**
 * The booking form. It only checks the name and contact and shows a line: nothing is sent anywhere yet.
 * To receive bookings, post `new FormData(form)` to your service inside submit(), or remove the form.
 */
export default function VisitForm() {
  const [status, setStatus] = useState<'ok' | 'error' | null>(null);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? '';
    const ok = Boolean(field('name') && field('contact'));
    setStatus(ok ? 'ok' : 'error');
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="vs-form" action="#" noValidate onSubmit={submit}>
      <p className="vs-form__title m-text-4">Book a slot at the bench</p>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__control" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone or email</span>
        <input className="m-field__control" name="contact" type="text" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Device</span>
        <select className="m-field__control" name="device">
          <option>Phone</option>
          <option>Laptop</option>
          <option>Tablet</option>
          <option>Console</option>
          <option>Something else</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Model</span>
        <input className="m-field__control" name="model" type="text" placeholder="e.g. iPhone 13, ThinkPad T14" />
      </label>
      {" "}
      <label className="m-field vs-wide">
        <span className="m-field__label">What is wrong?</span>
        <textarea className="m-field__control" name="fault" rows={3} />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">When</span>
        <select className="m-field__control" name="when">
          <option>Today, walk-in</option>
          <option>Tomorrow</option>
          <option>Later this week</option>
        </select>
      </label>
      {" "}
      <div className="vs-submit">
        <button className="m-btn-2" type="submit">
          <span className="m-btn__label">Book a slot</span>
        </button>
        {" "}
        <p className={status === 'error' ? 'vs-status m-text-3 is-error' : 'vs-status m-text-3'} role="status" data-ok={OK} data-error={ERROR}>{status === 'ok' ? OK : status === 'error' ? ERROR : ''}</p>
      </div>
    </form>
  );
}
