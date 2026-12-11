/** footer: dashed rule, one-line description, address, contact and page links, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="m-surface" data-8b-section="footer">
      <div className="ft-rule" aria-hidden="true" data-8b-items=":scope > .m-dash" data-8b-motion="dash">
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
        <span className="m-dash" />
      </div>
      <div className="ft-grid l-grid">
        <p className="ft-brand m-text-4">Reflow. Phones and laptops, opened in the window and handed back working.</p>
        <div className="ft-col m-text-3">
          <h2 className="m-text-3">Visit</h2>
          <p>23 Tib Street<br />Manchester M4 1LX</p>
          <p>Mon–Sat 09:00–19:00</p>
        </div>
        <div className="ft-col m-text-3">
          <h2 className="m-text-3">Contact</h2>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:bench@reflow.example">bench@reflow.example</a>
          {" "}
          <a className="m-link" href="#visit">Book a repair</a>
        </div>
        <div className="ft-col m-text-3">
          <h2 className="m-text-3">On this page</h2>
          {" "}
          <a className="m-link" href="#diagnosis">Diagnosis</a>
          {" "}
          <a className="m-link" href="#prices">Price wall</a>
          {" "}
          <a className="m-link" href="#refurb">Refurbished</a>
          {" "}
          <a className="m-link" href="#fleet">Business accounts</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
        </div>
      </div>
      <div className="ft-legal m-text-3">
        <p>© 2026 Reflow Repair Ltd · Registered in England · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link" href="#opening">Back to top</a>
      </div>
    </footer>
  );
}
