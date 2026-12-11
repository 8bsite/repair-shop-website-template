'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#diagnosis', label: 'Diagnosis' },
  { href: '#prices', label: 'Prices' },
  { href: '#refurb', label: 'Refurbished' },
  { href: '#fleet', label: 'Business' }
];

/** The bar and the phone menu of the navigation: the bar hides on scroll down, the menu opens as an overlay. */
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  // Which element gets focus after the next open/close (a link click moves none).
  const focusTarget = useRef<'close' | 'toggle' | null>(null);

  useEffect(() => {
    if (open) window.motionKit?.wheel?.stop();
    else window.motionKit?.wheel?.start();
    if (focusTarget.current === 'close') close.current?.focus();
    else if (focusTarget.current === 'toggle') toggle.current?.focus();
    focusTarget.current = null;
  }, [open]);

  const setMenu = (next: boolean) => {
    focusTarget.current = next ? 'close' : 'toggle';
    setOpen(next);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    let last = window.scrollY, travel = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 80 || travel < -24) setHidden(false);
      else if (travel > 24 && !bar.current?.contains(document.activeElement)) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className={hidden ? 'nav__bar is-hidden' : 'nav__bar'} ref={bar} onFocus={() => setHidden(false)}>
        <a className="nav__brand" href="#opening"><span className="nav__mark" aria-hidden="true"><span className="m-dash" /><span className="m-dash" /><span className="m-dash" /></span>Reflow</a>
        {" "}
        <p className="nav__hours m-text-3">Mon–Sat 09:00–19:00 · Walk-ins welcome</p>
        <nav className="nav__links-wrap" aria-label="Main">
          <ul className="nav__links">
            {LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav__end">
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a repair</span>
          </a>
          {" "}
          <button className="nav__toggle m-icon-btn" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="nav-menu" ref={toggle} onClick={() => setMenu(true)}>
            <span className="m-icon-btn__bar" />
            <span className="m-icon-btn__bar" />
          </button>
        </div>
      </div>
      <div className="nav__menu m-surface" id="nav-menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}>
        <button className="nav__menu-close m-icon-btn" type="button" aria-label="Close menu" ref={close} onClick={() => setMenu(false)}>
          <span className="m-icon-btn__bar" />
          <span className="m-icon-btn__bar" />
        </button>
        {" "}
        <nav aria-label="Menu">
          <ul className="nav__menu-links m-text-4">
            {LINKS.map(link => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="#visit">Visit &amp; book</a>
            </li>
          </ul>
        </nav>
        <div className="nav__menu-meta m-text-3">
          <p>23 Tib Street, Manchester M4 1LX</p>
          <p>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
          </p>
          <p>Mon–Sat 09:00–19:00 · Walk-ins welcome</p>
        </div>
      </div>
    </>
  );
}
