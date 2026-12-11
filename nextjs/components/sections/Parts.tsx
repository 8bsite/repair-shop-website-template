/** parts: comparison table of three options with four rows and an example price (demo: Original, Certified, Value parts) */
export default function Parts() {
  return (
    <section id="parts" className="m-surface-2" data-8b-section="parts">
      <p className="m-spread" data-8b-motion="spread" data-8b-split="words">We always say which part we fitted</p>
      <div className="pt-head l-grid">
        <h2 className="pt-title m-text-4">Three grades of part. You choose, and the receipt names the one we fitted.</h2>
        <figure className="pt-photo">
          <img src="https://images.unsplash.com/photo-1723299256651-814d70520c01?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGhvbmUlMjByZXBhaXJ8ZW58MXwyfHx8MTc5MTM4MjMyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A phone's internal parts laid out under blue light" width="1600" height="1600" loading="lazy" />
        </figure>
      </div>
      <table className="pt-sheet">
        <caption className="sr-only">The three grades of replacement part compared</caption>
        {" "}
        <thead>
          <tr>
            <td />
            <th scope="col" className="m-text-4">Original</th>
            <th scope="col" className="m-text-4">Certified</th>
            <th scope="col" className="m-text-4">Value</th>
          </tr>
        </thead>
        <tbody className="m-text-5" data-8b-items=":scope > tr" data-8b-motion="dash">
          <tr>
            <th scope="row" className="m-text-3"><span className="m-dash" aria-hidden="true" />Made by</th>
            <td>The phone's maker</td>
            <td>The same panel factories</td>
            <td>A good copy</td>
          </tr>
          <tr>
            <th scope="row" className="m-text-3"><span className="m-dash" aria-hidden="true" />Colour and brightness</th>
            <td>Identical</td>
            <td>Within a shade</td>
            <td>Slightly cooler</td>
          </tr>
          <tr>
            <th scope="row" className="m-text-3"><span className="m-dash" aria-hidden="true" />Face ID, True Tone, sensors</th>
            <td>All kept</td>
            <td>All kept</td>
            <td>True Tone moved over by us</td>
          </tr>
          <tr>
            <th scope="row" className="m-text-3"><span className="m-dash" aria-hidden="true" />Warranty</th>
            <td>12 months</td>
            <td>12 months</td>
            <td>6 months</td>
          </tr>
          <tr>
            <th scope="row" className="m-text-3"><span className="m-dash" aria-hidden="true" />iPhone 13 screen, fitted</th>
            <td>£189</td>
            <td>£129</td>
            <td>£89</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
