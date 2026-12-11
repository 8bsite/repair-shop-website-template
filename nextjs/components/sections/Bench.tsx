/** bench: how-we-work block: staircase heading over a wide photo cut into four strips, three columns of text (demo: "Fixed at the window.") (animation: scene:bench-strips) */
export default function Bench() {
  return (
    <section id="bench" className="m-surface" data-8b-section="bench">
      <p className="m-spread" data-8b-motion="spread" data-8b-split="words">Nothing goes to a back room</p>
      <h2 className="bn-title m-text-2"><span className="bn-w bn-w1">Fixed</span> <span className="bn-w bn-w2">at the</span> <span className="bn-w bn-w3">window.</span></h2>
      <figure className="bn-photo">
        <div className="bn-strips">
          <div className="bn-strip">
            <img src="https://images.unsplash.com/photo-1735875530804-d661ca2001da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWxlY3Ryb25pY3MlMjB3b3JrYmVuY2h8ZW58MXwwfHx8MTc5MTM4MjM0M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1240&amp;q=60" alt="A technician working on a phone under a magnifier at a lit repair bench" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="bn-strip" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1735875530804-d661ca2001da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWxlY3Ryb25pY3MlMjB3b3JrYmVuY2h8ZW58MXwwfHx8MTc5MTM4MjM0M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1240&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="bn-strip" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1735875530804-d661ca2001da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWxlY3Ryb25pY3MlMjB3b3JrYmVuY2h8ZW58MXwwfHx8MTc5MTM4MjM0M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1240&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="bn-strip" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1735875530804-d661ca2001da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWxlY3Ryb25pY3MlMjB3b3JrYmVuY2h8ZW58MXwwfHx8MTc5MTM4MjM0M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1240&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
          </div>
        </div>
        <figcaption className="m-text-3">The window bench on Tib Street: magnifier camera on, picture on the screen at the counter.</figcaption>
      </figure>
      <div className="bn-cols l-grid">
        <p className="m-text">The bench sits in the shop window under a magnifier camera that mirrors to a screen at the counter. Sit and watch, or get a coffee across the road and follow it on your phone.</p>
        <p className="m-text">Nothing goes to a back room. If the board has to come out, you see it come out; if a screw strips, you hear about it before we try again.</p>
        <p className="m-text">When it is done, the same twelve checks run again in front of you, and you sign the ticket only once everything works.</p>
      </div>
    </section>
  );
}
