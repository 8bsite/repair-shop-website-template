import type { CSSProperties } from 'react';

/** fleet: business offer with a weekly schedule drawn as bars on an hour grid (demo: office and school pickups, Monday to Friday) (animation: scene:fleet-cursor) */
export default function Fleet() {
  return (
    <section id="fleet" className="m-surface-2" data-8b-section="fleet">
      <p className="m-spread" data-8b-motion="spread" data-8b-split="words">One van, five routes, one invoice</p>
      <div className="fl-head l-grid">
        <h2 className="fl-title m-text-4">For offices and schools: we collect on a weekly route, leave a loan device for every one we take and invoice once a month.</h2>
        <div className="fl-side">
          <p className="m-text">Accounts start at five devices. Your staff hand broken kit to reception; it comes back on the next run with the ticket and the twelve checks attached.</p>
          {" "}
          <a data-8b-placeholder="email" className="m-btn-2" href="mailto:fleet@reflow.example">
            <span className="m-btn__label">Open an account</span>
          </a>
        </div>
      </div>
      <div className="fl-board">
        <div className="fl-axis m-text-3" aria-hidden="true">
          <span>08</span>
          <span>10</span>
          <span>12</span>
          <span>14</span>
          <span>16</span>
          <span>18</span>
        </div>
        <ol className="fl-days" data-8b-items=":scope > li">
          <li className="fl-day">
            <p className="fl-label">
              <span className="m-text-5">Monday</span>
              <span className="m-text-3">Northern Quarter, Ancoats</span>
            </p>
            <p className="fl-track">
              <span className="fl-win" style={{ '--a': "8.5", '--b': "10" } as CSSProperties}>
                <span className="fl-time m-text-3">08:30–10:00</span>
                <span className="fl-bar" />
              </span>
              <span className="fl-win" style={{ '--a': "15", '--b': "16.5" } as CSSProperties}>
                <span className="fl-time m-text-3">15:00–16:30</span>
                <span className="fl-bar" />
              </span>
            </p>
          </li>
          <li className="fl-day">
            <p className="fl-label">
              <span className="m-text-5">Tuesday</span>
              <span className="m-text-3">Salford Quays, MediaCity</span>
            </p>
            <p className="fl-track">
              <span className="fl-win" style={{ '--a': "9", '--b': "11" } as CSSProperties}>
                <span className="fl-time m-text-3">09:00–11:00</span>
                <span className="fl-bar" />
              </span>
              <span className="fl-win" style={{ '--a': "14", '--b': "15" } as CSSProperties}>
                <span className="fl-time m-text-3">14:00–15:00</span>
                <span className="fl-bar" />
              </span>
            </p>
          </li>
          <li className="fl-day">
            <p className="fl-label">
              <span className="m-text-5">Wednesday</span>
              <span className="m-text-3">Spinningfields, Deansgate</span>
            </p>
            <p className="fl-track">
              <span className="fl-win" style={{ '--a': "8", '--b': "9.5" } as CSSProperties}>
                <span className="fl-time m-text-3">08:00–09:30</span>
                <span className="fl-bar" />
              </span>
              <span className="fl-win" style={{ '--a': "13", '--b': "15" } as CSSProperties}>
                <span className="fl-time m-text-3">13:00–15:00</span>
                <span className="fl-bar" />
              </span>
            </p>
          </li>
          <li className="fl-day">
            <p className="fl-label">
              <span className="m-text-5">Thursday</span>
              <span className="m-text-3">Oxford Road universities</span>
            </p>
            <p className="fl-track">
              <span className="fl-win" style={{ '--a': "10", '--b': "12.5" } as CSSProperties}>
                <span className="fl-time m-text-3">10:00–12:30</span>
                <span className="fl-bar" />
              </span>
              <span className="fl-win" style={{ '--a': "16", '--b': "17.5" } as CSSProperties}>
                <span className="fl-time m-text-3">16:00–17:30</span>
                <span className="fl-bar" />
              </span>
            </p>
          </li>
          <li className="fl-day">
            <p className="fl-label">
              <span className="m-text-5">Friday</span>
              <span className="m-text-3">Didsbury, Stockport</span>
            </p>
            <p className="fl-track">
              <span className="fl-win" style={{ '--a': "9", '--b': "10.5" } as CSSProperties}>
                <span className="fl-time m-text-3">09:00–10:30</span>
                <span className="fl-bar" />
              </span>
              <span className="fl-win" style={{ '--a': "14.5", '--b': "16" } as CSSProperties}>
                <span className="fl-time m-text-3">14:30–16:00</span>
                <span className="fl-bar" />
              </span>
            </p>
          </li>
        </ol>
        <div className="fl-cursor" aria-hidden="true" />
      </div>
    </section>
  );
}
