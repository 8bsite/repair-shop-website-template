/** mailin: how it works: four steps under one dashed line and a button (demo: repair by post) */
export default function Mailin() {
  return (
    <section id="mailin" className="m-surface" data-8b-section="mailin">
      <p className="m-spread" data-8b-motion="spread" data-8b-split="words">Not in Manchester? Post it to the bench</p>
      <div className="ml-grid l-grid">
        <h2 className="ml-title m-text-2">Post it.</h2>
        <ol className="ml-steps" data-8b-items=":scope > li" data-8b-motion="dash">
          <li className="ml-step">
            <span className="m-dash" aria-hidden="true" />
            <h3 className="m-text-5">Book online</h3>
            <p className="m-text">Tell us the model and the fault. We reply with a price range the same day.</p>
          </li>
          <li className="ml-step">
            <span className="m-dash" aria-hidden="true" />
            <h3 className="m-text-5">Box it</h3>
            <p className="m-text">We send a padded box and a prepaid label. Drop it at any post office.</p>
          </li>
          <li className="ml-step">
            <span className="m-dash" aria-hidden="true" />
            <h3 className="m-text-5">Watch the diagnosis</h3>
            <p className="m-text">A video call from the bench camera. You approve the final price before work starts.</p>
          </li>
          <li className="ml-step">
            <span className="m-dash" aria-hidden="true" />
            <h3 className="m-text-5">Back by courier</h3>
            <p className="m-text">Fixed, tested and tracked home, usually within three working days.</p>
          </li>
        </ol>
        <div className="ml-cta">
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Request a box</span>
          </a>
          {" "}
          <p className="m-text-3">Return postage is free on repairs over £60.</p>
        </div>
      </div>
    </section>
  );
}
