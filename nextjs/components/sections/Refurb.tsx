/** refurb: horizontal shelf of numbered products with photo, specs, price and a Reserve link (demo: five refurbished devices) (animation: scene:refurb-shelf) */
export default function Refurb() {
  return (
    <section id="refurb" className="m-surface" data-8b-section="refurb">
      <div className="rf-pin">
        <p className="m-spread" data-8b-motion="spread" data-8b-split="words">They came in for parts and left whole</p>
        <div className="rf-track" data-8b-items=":scope > .rf-item">
          <div className="rf-intro">
            <h2 className="rf-title m-text-2">Second life</h2>
            <p className="m-text">Devices traded in or left behind, rebuilt at the same bench with a new battery, run through the twelve checks and sold with the same 12-month warranty. Grade A shows no wear; grade B has light marks on the case and a perfect screen.</p>
          </div>
          <article className="rf-item">
            <p className="rf-num m-text-3">(01)</p>
            <figure className="rf-photo">
              <img src="https://images.unsplash.com/photo-1589492477829-5e65395b66cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cmVmdXJiaXNoZWQlMjBzbWFydHBob25lfGVufDF8MXx8fDE3OTEzODIzNDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="A space grey iPhone 11 Pro standing on a white surface" width="1600" height="2400" loading="lazy" />
            </figure>
            <h3 className="rf-name m-text-4">iPhone 11 Pro</h3>
            <p className="rf-spec m-text-3">256 GB · Space grey · Grade A · new battery</p>
            <p className="rf-buy">
              <span className="rf-price m-text-5">£329</span>
              <a className="m-link m-text-3" href="#visit">Reserve</a>
            </p>
          </article>
          <article className="rf-item">
            <p className="rf-num m-text-3">(02)</p>
            <figure className="rf-photo">
              <img src="https://images.unsplash.com/photo-1660945742817-217842d82b55?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHVzZWQlMjBsYXB0b3B8ZW58MXwxfHx8MTc5MTM4MjM0NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="A dark MacBook Air open on a pale grey surface" width="1600" height="2400" loading="lazy" />
            </figure>
            <h3 className="rf-name m-text-4">MacBook Air 13" M2</h3>
            <p className="rf-spec m-text-3">8 GB · 256 GB · Midnight · Grade A</p>
            <p className="rf-buy">
              <span className="rf-price m-text-5">£749</span>
              <a className="m-link m-text-3" href="#visit">Reserve</a>
            </p>
          </article>
          <article className="rf-item">
            <p className="rf-num m-text-3">(03)</p>
            <figure className="rf-photo">
              <img src="https://images.unsplash.com/photo-1650265424401-9d34eecae180?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dXNlZCUyMGxhcHRvcHxlbnwxfDF8fHwxNzkxMzgyMzQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="A space grey MacBook Pro half open, lit from the side" width="1600" height="2070" loading="lazy" />
            </figure>
            <h3 className="rf-name m-text-4">MacBook Pro 16" M1 Pro</h3>
            <p className="rf-spec m-text-3">16 GB · 512 GB · Space grey · Grade B</p>
            <p className="rf-buy">
              <span className="rf-price m-text-5">£1,190</span>
              <a className="m-link m-text-3" href="#visit">Reserve</a>
            </p>
          </article>
          <article className="rf-item">
            <p className="rf-num m-text-3">(04)</p>
            <figure className="rf-photo">
              <img src="https://images.unsplash.com/photo-1779011008933-0ee9d2ab7abc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBob25lJTIwYmF0dGVyeSUyMHJlcGxhY2VtZW50fGVufDF8Mnx8fDE3OTEzODIzNDd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="A hand holding a thin white iPhone Air edge-on" width="1600" height="1600" loading="lazy" />
            </figure>
            <h3 className="rf-name m-text-4">iPhone Air</h3>
            <p className="rf-spec m-text-3">256 GB · Cloud white · Grade A</p>
            <p className="rf-buy">
              <span className="rf-price m-text-5">£699</span>
              <a className="m-link m-text-3" href="#visit">Reserve</a>
            </p>
          </article>
          <article className="rf-item">
            <p className="rf-num m-text-3">(05)</p>
            <figure className="rf-photo">
              <img src="https://images.unsplash.com/photo-1651241680016-cc9e407e7dc3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dXNlZCUyMGxhcHRvcHxlbnwxfDF8fHwxNzkxMzgyMzQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="A silver MacBook Pro seen from behind, lid open" width="1600" height="2400" loading="lazy" />
            </figure>
            <h3 className="rf-name m-text-4">MacBook Pro 14" M2 Pro</h3>
            <p className="rf-spec m-text-3">16 GB · 1 TB · Silver · Grade A</p>
            <p className="rf-buy">
              <span className="rf-price m-text-5">£1,050</span>
              <a className="m-link m-text-3" href="#visit">Reserve</a>
            </p>
          </article>
          <div className="rf-end">
            <p className="m-text-4">New stock lands every Thursday.</p>
            <p className="m-text">Ask at the counter or call <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">0161 000 0000</a> and we will hold a device for two days.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
