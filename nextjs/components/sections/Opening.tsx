import type { CSSProperties } from 'react';
import LoopSection from '@/components/ui/LoopSection';

/** opening: two screens: a dash-built wordmark with headline and contact bar, then a staircase statement with three photos (demo: REFLOW, "Most broken things are fixable.") (animation: scene:opening) */
export default function Opening() {
  return (
    <LoopSection id="opening" data-8b-section="opening">
      <div className="op-stage m-surface">
        <div className="op-wm" aria-hidden="true">
          <span className="op-wm__half">
            <span className="op-wm__letter" style={{ '--l': "0" } as CSSProperties}>
              <span className="op-wm__row" data-r="0" style={{ '--r': "0" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 4" }} />
              </span>
              <span className="op-wm__row" data-r="1" style={{ '--r': "1" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="2" style={{ '--r': "2" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="3" style={{ '--r': "3" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 4" }} />
              </span>
              <span className="op-wm__row" data-r="4" style={{ '--r': "4" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "3/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="5" style={{ '--r': "5" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "4/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="6" style={{ '--r': "6" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
            </span>
            <span className="op-wm__letter" style={{ '--l': "1" } as CSSProperties}>
              <span className="op-wm__row" data-r="0" style={{ '--r': "0" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 5" }} />
              </span>
              <span className="op-wm__row" data-r="1" style={{ '--r': "1" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="2" style={{ '--r': "2" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="3" style={{ '--r': "3" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 4" }} />
              </span>
              <span className="op-wm__row" data-r="4" style={{ '--r': "4" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="5" style={{ '--r': "5" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="6" style={{ '--r': "6" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 5" }} />
              </span>
            </span>
            <span className="op-wm__letter" style={{ '--l': "2" } as CSSProperties}>
              <span className="op-wm__row" data-r="0" style={{ '--r': "0" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 5" }} />
              </span>
              <span className="op-wm__row" data-r="1" style={{ '--r': "1" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="2" style={{ '--r': "2" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="3" style={{ '--r': "3" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 4" }} />
              </span>
              <span className="op-wm__row" data-r="4" style={{ '--r': "4" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="5" style={{ '--r': "5" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="6" style={{ '--r': "6" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
            </span>
          </span>
          <span className="op-wm__half">
            <span className="op-wm__letter" style={{ '--l': "3" } as CSSProperties}>
              <span className="op-wm__row" data-r="0" style={{ '--r': "0" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="1" style={{ '--r': "1" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="2" style={{ '--r': "2" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="3" style={{ '--r': "3" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="4" style={{ '--r': "4" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="5" style={{ '--r': "5" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="6" style={{ '--r': "6" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 5" }} />
              </span>
            </span>
            <span className="op-wm__letter" style={{ '--l': "4" } as CSSProperties}>
              <span className="op-wm__row" data-r="0" style={{ '--r': "0" } as CSSProperties}>
                <i style={{ gridColumn: "2/span 3" }} />
              </span>
              <span className="op-wm__row" data-r="1" style={{ '--r': "1" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="2" style={{ '--r': "2" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="3" style={{ '--r': "3" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="4" style={{ '--r': "4" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="5" style={{ '--r': "5" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="6" style={{ '--r': "6" } as CSSProperties}>
                <i style={{ gridColumn: "2/span 3" }} />
              </span>
            </span>
            <span className="op-wm__letter" style={{ '--l': "5" } as CSSProperties}>
              <span className="op-wm__row" data-r="0" style={{ '--r': "0" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="1" style={{ '--r': "1" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="2" style={{ '--r': "2" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="3" style={{ '--r': "3" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "3/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="4" style={{ '--r': "4" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "3/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
              <span className="op-wm__row" data-r="5" style={{ '--r': "5" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 2" }} />
                <i style={{ gridColumn: "4/span 2" }} />
              </span>
              <span className="op-wm__row" data-r="6" style={{ '--r': "6" } as CSSProperties}>
                <i style={{ gridColumn: "1/span 1" }} />
                <i style={{ gridColumn: "5/span 1" }} />
              </span>
            </span>
          </span>
        </div>
        <div className="op-copy">
          <h1 className="op-title m-text-4"><span className="sr-only">Reflow: </span>Phone and laptop repair, done at the window while you watch.</h1>
          <p className="op-lead m-text">A free fifteen-minute diagnosis and a fixed price before we pick up a screwdriver. Most screens and batteries are back in your hand within the hour.</p>
          <div className="op-actions">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a repair</span>
            </a>
            {" "}
            <a className="m-link" href="#prices">See the price wall</a>
          </div>
        </div>
        <ul className="op-bar m-text-3">
          <li>23 Tib Street, Manchester</li>
          <li>
            <a data-8b-placeholder="phone" href="tel:+441610000000">0161 000 0000</a>
          </li>
          <li>Walk-ins until 18:00</li>
          <li>Mon–Sat 09:00–19:00</li>
        </ul>
        <div className="op-flood" aria-hidden="true" />
      </div>
      <div className="op-second m-surface-2">
        <p className="m-spread" data-8b-motion="spread" data-8b-split="words">Cracked, drowned, drained, dead or just slow</p>
        <div className="op-stair">
          <h2 className="op-stair__title m-text-2"><span className="op-stair__word w1">Most</span> <span className="op-stair__word w2">broken</span> <span className="op-stair__word w3">things</span> <span className="op-stair__word w4">are</span> <span className="op-stair__word w5"><span className="m-select">fixable.</span></span></h2>
          <div className="op-tiles">
            <figure className="op-tile t1">
              <img loading="lazy" src="https://images.unsplash.com/photo-1756408547337-34e12d0e6242?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y3JhY2tlZCUyMHBob25lJTIwc2NyZWVufGVufDF8Mnx8fDE3OTEzODIzNDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="Splinters of shattered screen glass on a dark surface" width="1600" height="1600" />
            </figure>
            <figure className="op-tile t2">
              <img loading="lazy" src="https://images.unsplash.com/photo-1624465991603-ea7793b4fc7d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGhvbmUlMjByZXBhaXJ8ZW58MXwyfHx8MTc5MTM4MjMyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="An opened phone with its battery and logic board exposed" width="1600" height="1600" />
            </figure>
            <figure className="op-tile t3">
              <img loading="lazy" src="https://images.unsplash.com/photo-1592919671972-0e8d55457cb1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c21hcnRwaG9uZSUyMGRpc2Fzc2VtYmxlZHxlbnwxfDJ8fHwxNzkxMzgyMzQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A processor cleaned of old thermal paste, ready for a fresh layer" width="1600" height="1600" />
            </figure>
          </div>
        </div>
        <div className="op-note">
          <p className="op-note__text m-text">Since 2014 we have opened phones and laptops on Tib Street: cracked glass, tired batteries, drowned boards, ports packed with pocket lint. We tell you what is wrong, what it costs and whether it is worth it — sometimes the honest answer is a brush, a minute and no bill. <a className="m-link" href="#diagnosis">How the free diagnosis works</a></p>
        </div>
      </div>
    </LoopSection>
  );
}
