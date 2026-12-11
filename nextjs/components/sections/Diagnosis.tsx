/** diagnosis: service explainer: staircase heading, paragraph and a twelve-row checklist with results and a quote (demo: the free diagnosis) (animation: scene:diagnosis-scan) */
export default function Diagnosis() {
  return (
    <section id="diagnosis" className="m-surface" data-8b-section="diagnosis">
      <div className="dg-inner">
        <p className="m-spread" data-8b-motion="spread" data-8b-split="words">We say what is wrong before we say what it costs</p>
        <div className="dg-grid">
          <div className="dg-head">
            <h2 className="dg-title m-text-2"><span className="dg-w">Fifteen</span> <span className="dg-w">minutes,</span> <span className="dg-w">free,</span> <span className="dg-w">out loud.</span></h2>
            <p className="dg-lead m-text">Before any quote, your phone or laptop goes on the test bench in front of you. Twelve checks, each one said out loud and written on your ticket. You leave with the list whether you book the repair or not.</p>
          </div>
          <div className="dg-board">
            <p className="dg-board__head m-text-3">
              <span>Check</span>
              <span>Result</span>
            </p>
            <div className="dg-listwrap">
              <div className="dg-band" aria-hidden="true" />
              <ol className="dg-list" data-8b-items=":scope > li">
                <li className="dg-row m-text-5">
                  <span className="dg-name">Display and touch</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result is-fault"><span className="m-dash" aria-hidden="true" />Replace glass</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Battery health</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result is-fault"><span className="m-dash" aria-hidden="true" />71%, replace</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Charging port</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Lint, cleaned free</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Speakers and microphones</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Pass</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Cameras and flash</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Pass</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Face ID and sensors</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Pass</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Water indicators</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Dry</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Board power draw</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Normal</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Wi-Fi, Bluetooth, signal</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Pass</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Buttons and switches</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Pass</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Storage health</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Pass</span>
                  </span>
                </li>
                <li className="dg-row m-text-5">
                  <span className="dg-name">Frame and housing</span>
                  <span className="dg-state">
                    <span className="dg-pending" aria-hidden="true">Queued</span>
                    <span className="dg-result"><span className="m-dash" aria-hidden="true" />Small dent, leave</span>
                  </span>
                </li>
              </ol>
            </div>
            <p className="dg-sum m-text">Two repairs found: the glass and the battery. <strong>Quote £129, ready in 50 minutes.</strong> Approve it, or take the list and walk away.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
