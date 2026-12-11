import VisitForm from '@/components/ui/VisitForm';

/** visit: contact and booking: staircase heading, address, hours, phone and email, a photo and a booking form (placeholders) (animation: scene:visit-grow) */
export default function Visit() {
  return (
    <section id="visit" className="m-surface-2" data-8b-section="visit">
      <h2 className="vs-title m-text-2"><span className="vs-w vs-w1">Come</span> <span className="vs-w vs-w2">to the</span> <span className="vs-w vs-w3">bench.</span></h2>
      <div className="vs-grid l-grid">
        <div className="vs-info">
          <dl className="vs-facts">
            <div>
              <dt className="m-text-3">Address</dt>
              <dd className="m-text">23 Tib Street, Northern Quarter<br />Manchester M4 1LX</dd>
            </div>
            <div>
              <dt className="m-text-3">Hours</dt>
              <dd className="m-text">Monday to Saturday, 09:00–19:00<br />Walk-ins until 18:00 · Sunday closed</dd>
            </div>
            <div>
              <dt className="m-text-3">Call or write</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a>
                <br />
                <a data-8b-placeholder="email" className="m-link" href="mailto:bench@reflow.example">bench@reflow.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-3">Getting here</dt>
              <dd className="m-text">Four minutes from the Market Street tram stop. Bike rack outside the window.</dd>
            </div>
          </dl>
          <figure className="vs-photo">
            <img src="https://images.unsplash.com/photo-1777153184385-cff867582a1c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZWxlY3Ryb25pY3MlMjB3b3JrYmVuY2h8ZW58MXwwfHx8MTc5MTM4MjM0M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A technician at a crowded workbench soldering a small board, in black and white" width="1600" height="1084" loading="lazy" />
          </figure>
        </div>
        <VisitForm />
      </div>
    </section>
  );
}
