/** reviews: three customer quotes in large type, each with name and device (animation: scene:reviews-read) */
export default function Reviews() {
  return (
    <section id="reviews" className="m-surface-2" data-8b-section="reviews">
      <p className="m-spread" data-8b-motion="spread" data-8b-split="words">Said at the counter</p>
      <ul className="rv-list" data-8b-items=":scope > li">
        <li className="rv-item">
          <blockquote className="rv-quote m-text-4">
            <span className="rv-sel" aria-hidden="true" />
            <p data-8b-split="words">They showed me the water damage under the magnifier before I paid anything. Fixed in a day, and cheaper than the quote.</p>
          </blockquote>
          <p className="rv-by m-text-3">Priya · Pixel 7 · water damage</p>
        </li>
        <li className="rv-item">
          <blockquote className="rv-quote m-text-4">
            <span className="rv-sel" aria-hidden="true" />
            <p data-8b-split="words">I watched them swap my MacBook keyboard from the café across the road. It felt like a cooking show with screwdrivers.</p>
          </blockquote>
          <p className="rv-by m-text-3">Tom · MacBook Pro 13" · keyboard</p>
        </li>
        <li className="rv-item">
          <blockquote className="rv-quote m-text-4">
            <span className="rv-sel" aria-hidden="true" />
            <p data-8b-split="words">They told me my old iPad was not worth fixing and sold me a rebuilt one with a year's warranty. That honesty is why I keep coming back.</p>
          </blockquote>
          <p className="rv-by m-text-3">Aisha · iPad Air · refurbished</p>
        </li>
      </ul>
    </section>
  );
}
