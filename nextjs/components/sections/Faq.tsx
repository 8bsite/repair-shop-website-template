/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" className="m-surface" data-8b-section="faq">
      <p className="m-spread" data-8b-motion="spread" data-8b-split="words">Asked at the counter</p>
      <div className="fq-grid l-grid">
        <h2 className="fq-title m-text-2"><span>Before</span> <span>you</span> <span>ask.</span></h2>
        <div className="fq-list" data-8b-items=":scope > details">
          <details className="fq-item">
            <summary className="m-text-4">Do I need to give you my passcode?</summary>
            <p className="m-text">For screens, batteries, ports and cameras, no: we test those with the phone locked. For board and data work we ask for it on the ticket and delete it from our notes when the job is closed.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-4">Will I lose my photos and messages?</summary>
            <p className="m-text">A screen, battery or port repair never touches your storage. Back up anyway if you can; for water and board repairs we tell you the risk before we start.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-4">What if you cannot fix it?</summary>
            <p className="m-text">You pay nothing beyond the free diagnosis. If a part has to be ordered just for you, we say so before ordering it.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-4">Do you fix water damage?</summary>
            <p className="m-text">Yes. Bring it in switched off, and skip the bag of rice. We clean the board in an ultrasonic bath and tell you within a day what survived.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-4">What does the warranty cover?</summary>
            <p className="m-text">The part we fitted and our work on it, for twelve months from the ticket date. Drops and new water damage are not covered, but we will still look at it for free.</p>
          </details>
          <details className="fq-item">
            <summary className="m-text-4">Do you buy broken devices?</summary>
            <p className="m-text">We do, for parts or to rebuild for the refurbished shelf. Bring it in and we make an offer after the diagnosis.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
