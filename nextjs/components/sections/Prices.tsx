import type { CSSProperties } from 'react';

/** prices: price list table grouped by device, each row with models, a time bar and a price (demo: Price wall) */
export default function Prices() {
  return (
    <section id="prices" className="m-surface-2" data-8b-section="prices">
      <p className="m-spread" data-8b-motion="spread" data-8b-split="words">The same board hangs behind the counter</p>
      <div className="pr-head l-grid">
        <h2 className="pr-title m-text-2">Price wall</h2>
        <p className="pr-note m-text">Every price includes the part, the labour, a 12-month warranty and VAT. If the diagnosis finds a cheaper fix, <span className="m-select" data-8b-motion="select">you pay the cheaper price</span>.</p>
      </div>
      <table className="pr-table">
        <caption className="sr-only">Repair prices and typical bench times</caption>
        {" "}
        <thead className="m-text-3">
          <tr>
            <th scope="col">Repair</th>
            <th scope="col">Time at the bench <span className="pr-scale" aria-hidden="true">0–3 h</span></th>
            <th scope="col">From</th>
          </tr>
        </thead>
        <tbody data-8b-items=":scope > tr:not(.pr-group)" data-8b-motion="dash">
          <tr className="pr-group">
            <th colSpan={3} scope="colgroup" className="m-text-3">Phones</th>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Screen, glass and display</span>
              <span className="pr-models m-text-3">iPhone 11–16, Pixel 6–9, Galaxy S21–S24</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "45" } as CSSProperties} />
                <span className="m-text-3">45 min</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£89</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Battery</span>
              <span className="pr-models m-text-3">Most phones made since 2018</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "30" } as CSSProperties} />
                <span className="m-text-3">30 min</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£49</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Charging port</span>
              <span className="pr-models m-text-3">USB-C and Lightning</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "40" } as CSSProperties} />
                <span className="m-text-3">40 min</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£45</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Rear glass</span>
              <span className="pr-models m-text-3">iPhone 12–16</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "120" } as CSSProperties} />
                <span className="m-text-3">2 h</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£69</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Camera lens</span>
              <span className="pr-models m-text-3">All models</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "20" } as CSSProperties} />
                <span className="m-text-3">20 min</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£35</td>
          </tr>
        </tbody>
        <tbody data-8b-items=":scope > tr:not(.pr-group)" data-8b-motion="dash">
          <tr className="pr-group">
            <th colSpan={3} scope="colgroup" className="m-text-3">Laptops</th>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Screen</span>
              <span className="pr-models m-text-3">MacBook Air and Pro since 2018, ThinkPad, XPS</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "180" } as CSSProperties} />
                <span className="m-text-3">3 h</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£179</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Battery</span>
              <span className="pr-models m-text-3">Most laptops made since 2016</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "60" } as CSSProperties} />
                <span className="m-text-3">1 h</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£99</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Keyboard</span>
              <span className="pr-models m-text-3">MacBook, ThinkPad, Surface</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "150" } as CSSProperties} />
                <span className="m-text-3">2 h 30</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£119</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Fan clean and thermal paste</span>
              <span className="pr-models m-text-3">All laptops</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "60" } as CSSProperties} />
                <span className="m-text-3">1 h</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£59</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Charging port or power jack</span>
              <span className="pr-models m-text-3">All laptops</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "120" } as CSSProperties} />
                <span className="m-text-3">2 h</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£79</td>
          </tr>
        </tbody>
        <tbody data-8b-items=":scope > tr:not(.pr-group)" data-8b-motion="dash">
          <tr className="pr-group">
            <th colSpan={3} scope="colgroup" className="m-text-3">Tablets and consoles</th>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">iPad glass</span>
              <span className="pr-models m-text-3">iPad 7–10, Air, mini</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "120" } as CSSProperties} />
                <span className="m-text-3">2 h</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£79</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">Joystick drift</span>
              <span className="pr-models m-text-3">Switch, Switch OLED, Switch Lite</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "30" } as CSSProperties} />
                <span className="m-text-3">30 min</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£35</td>
          </tr>
          <tr>
            <th scope="row">
              <span className="pr-name m-text-5">HDMI port</span>
              <span className="pr-models m-text-3">PlayStation 5, Xbox Series</span>
            </th>
            <td>
              <span className="pr-time">
                <span className="pr-bar m-dash" style={{ '--m': "120" } as CSSProperties} />
                <span className="m-text-3">2 h</span>
              </span>
            </td>
            <td className="pr-price m-text-5">£85</td>
          </tr>
        </tbody>
      </table>
      <p className="pr-foot m-text-3">Water damage and data recovery are priced after the diagnosis: usually a day at the bench, from £59.</p>
    </section>
  );
}
