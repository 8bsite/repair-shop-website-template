// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const section = document.getElementById('opening');
    const stage = section.querySelector('.op-stage');
    const wm = section.querySelector('.op-wm');
    const second = section.querySelector('.op-second');
    const words = [...section.querySelectorAll('.op-stair__word')];
    motionKit.measure(() => {
      motionKit.set(section, {
        '--opening-run': second.offsetTop + 'px',
        '--opening-unit': wm.offsetHeight / 7 + 'px',
        '--opening-ft': wm.offsetTop + 'px',
        '--opening-fb': stage.offsetHeight - wm.offsetTop - wm.offsetHeight + 'px'
      });
      words.forEach(word => motionKit.set(word, { '--opening-wx': -word.offsetLeft + 'px' }));
    });
  });

  // scene-script:diagnosis-scan
  motionKit.scene('diagnosis-scan', () => {
    const section = document.getElementById('diagnosis');
    const list = section.querySelector('.dg-list');
    const band = section.querySelector('.dg-band');
    const rows = [...list.children];
    const n = rows.length;
    const held = matchMedia('(min-width: 64em) and (min-height: 760px)');
    const run = document.createElement('div');
    run.className = 'dg-run';
    run.setAttribute('aria-hidden', 'true');
    section.append(run);
    let tops = [], shown = -1;
    const update = p => {
      const pos = Math.min(Math.max(p, 0), 1) * n;
      const i = Math.min(Math.floor(pos), n - 1);
      const active = p > 0 && pos < n ? i : -1;
      if (active >= 0 && active !== shown) {
        if (shown < 0) band.classList.add('is-snap');
        motionKit.set(band, { '--diagnosis-y': tops[active] + 'px' });
        if (shown < 0) { getComputedStyle(band).translate; band.classList.remove('is-snap'); }
      }
      shown = active;
      rows.forEach((row, k) => {
        row.classList.toggle('is-done', k < Math.floor(pos));
        row.classList.toggle('is-scan', k === active);
      });
      band.classList.toggle('is-on', active >= 0);
      section.classList.toggle('is-summed', pos >= n);
    };
    motionKit.measure(() => {
      tops = rows.map(row => row.offsetTop);
      motionKit.set(band, { height: rows[0].offsetHeight + 'px' });
      motionKit.set(section, { '--diagnosis-top': parseFloat(getComputedStyle(section).paddingTop) + 'px' });
    });
    motionKit.track(run, 'top 0%', 'bottom 0%', p => { if (held.matches) update(p); });
    motionKit.track(list, 'top 70%', 'bottom 40%', p => { if (!held.matches) update(p); });
  });

  // scene-script:refurb-shelf
  motionKit.scene('refurb-shelf', () => {
    const section = document.getElementById('refurb');
    const pin = section.querySelector('.rf-pin');
    const track = section.querySelector('.rf-track');
    motionKit.measure(() => {
      const style = getComputedStyle(pin);
      const inner = pin.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      motionKit.set(section, { '--refurb-run': Math.max(0, track.scrollWidth - inner) + 'px' });
    });
  });

  // scene-script:fleet-cursor
  motionKit.scene('fleet-cursor', () => {
    const section = document.getElementById('fleet');
    const board = section.querySelector('.fl-board');
    const cursor = section.querySelector('.fl-cursor');
    const track = section.querySelector('.fl-track');
    const bars = [...section.querySelectorAll('.fl-win')].map(win => ({
      bar: win.querySelector('.fl-bar'), a: parseFloat(win.style.getPropertyValue('--a')), b: parseFloat(win.style.getPropertyValue('--b'))
    }));
    motionKit.measure(() => {
      const outer = board.getBoundingClientRect(), inner = track.getBoundingClientRect();
      motionKit.set(cursor, { '--fleet-x': inner.left - outer.left - 1 + 'px', '--fleet-w': inner.width + 'px' });
    });
    motionKit.track(board, 'top 72%', 'bottom 38%', p => {
      const hour = 8 + p * 10;
      cursor.classList.toggle('is-on', p > 0 && p < 1);
      bars.forEach(({ bar, a, b }) => {
        bar.classList.toggle('is-past', p >= 1 || hour >= b);
        bar.classList.toggle('is-now', p > 0 && p < 1 && hour >= a && hour < b);
      });
    });
  });

  // scene-script:reviews-read
  motionKit.scene('reviews-read', () => {
    document.querySelectorAll('#reviews .rv-quote').forEach(quote => {
      const text = quote.querySelector('[data-8b-split]');
      const box = quote.querySelector('.rv-sel');
      let words = [], boxes = [], current = -1;
      const measure = () => {
        words.forEach(word => word.classList.remove('is-sel'));
        box.classList.remove('is-on');
        current = -1;
        words = [...text.querySelectorAll('.w')];
        const origin = quote.getBoundingClientRect();
        boxes = words.map(word => {
          const r = word.getBoundingClientRect();
          return { x: r.left - origin.left, y: r.top - origin.top, w: r.width, h: r.height };
        });
      };
      const select = i => {
        if (i === current) return;
        if (current >= 0) words[current].classList.remove('is-sel');
        const first = current < 0;
        current = i;
        box.classList.toggle('is-on', i >= 0);
        if (i < 0) return;
        words[i].classList.add('is-sel');
        const b = boxes[i], pad = b.h * .08;
        if (first) box.classList.add('is-snap');
        motionKit.set(box, { '--reviews-x': b.x - pad + 'px', '--reviews-y': b.y + 'px', '--reviews-sx': (b.w + pad * 2) / 100, '--reviews-sy': b.h / 100 });
        if (first) { getComputedStyle(box).translate; box.classList.remove('is-snap'); }
      };
      motionKit.measure(measure);
      motionKit.track(quote, 'top 72%', 'bottom 36%', p => {
        if (!words.length || !words[0].isConnected) measure();
        select(p > 0 && p < 1 && words.length ? Math.min(words.length - 1, Math.floor(p * words.length)) : -1);
      });
    });
  });

  // scene-script:visit-grow
  motionKit.scene('visit-grow', () => {
    const title = document.querySelector('#visit .vs-title');
    const words = [...title.querySelectorAll('.vs-w')];
    motionKit.measure(() => {
      const scale = 14 / parseFloat(getComputedStyle(title).fontSize);
      const widths = words.map(word => word.offsetWidth * scale);
      const gap = (title.clientWidth - widths.reduce((sum, w) => sum + w, 0)) / Math.max(1, words.length - 1);
      let x = 0;
      words.forEach((word, i) => {
        motionKit.set(word, { '--visit-x': x - word.offsetLeft + 'px', '--visit-y': -word.offsetTop + 'px', '--visit-s': scale });
        x += widths[i] + gap;
      });
    });
  });
}
