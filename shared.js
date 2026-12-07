// HodHod home feed demo. The phone, its screens and the finger live here; each scene stages them.
window.W = {
  // a point on the phone's screen (390 x 844) in stage px: the phone is scaled 1.06 about (1280, 540)
  P(x, y) { return [1280 + (x - 195) * 1.06, 540 + (y - 422) * 1.06]; },
  ic(n, c, s, f) {
    const d = {
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
      cam: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l2-3h4l2 3"/>',
      heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>',
      save: '<path d="M6 3h12v18l-6-4-6 4z"/>',
      home: '<path d="M3 11l9-7 9 7v9H3z"/>',
      people: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><circle cx="17" cy="9" r="2.5"/>',
      me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',
      genie: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2"/><circle cx="12" cy="12" r="2.5"/>',
      star: '<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>',
      right: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M19 12H5M11 6l-6 6 6 6"/>', back: '<path d="M15 5l-7 7 7 7"/>',
      down: '<path d="M12 5v14M6 13l6 6 6-6"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
      check: '<path d="M5 12l5 5 9-10"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', tap: '<circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="9"/>'
    };
    return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" style="fill:' + (f || 'none') + ';stroke:' + c + ';stroke-width:2;stroke-linecap:round;stroke-linejoin:round">' + d[n] + '</svg>';
  },
  dots(on, n, cls) { let s = '<div class="u-dots ' + (cls || '') + '">'; for (let i = 0; i < n; i++) s += '<i' + (i === on ? ' class="on"' : '') + '></i>'; return s + '</div>'; },
  phone(inner, cls) { return '<div class="ph ' + cls + '"><div class="ph-scr">' + inner + '</div></div>'; },
  bird(kit, light, h) { return '<img class="u-bird" src="' + kit.assets.url(light ? 'bird-white.png' : 'bird.png') + '" style="height:' + (h || 28) + 'px">'; },
  hdr(kit, dark) { return '<div class="u-hdr' + (dark ? ' dk' : '') + '">' + W.bird(kit, dark) + '<div class="u-search">' + W.ic('search', dark ? '#A8A8A8' : '#5C5C58', 16) + '<span>Make a wish…</span></div></div>'; },
  homeHdr(kit) {
    return '<div style="position:absolute;left:0;right:0;top:0;height:114px;background:#FFFFFF;padding:16px 16px 0;box-sizing:border-box"><div style="display:flex;justify-content:space-between;align-items:center">' + W.bird(kit, false, 32) +
      '<span style="font-size:12px;font-weight:600;color:#5C5C58">EN · عربي</span></div><div style="margin-top:12px;height:46px;border:1.5px solid #D6D6D2;border-radius:23px;display:flex;align-items:center;gap:10px;padding:0 14px;box-sizing:border-box;font-size:15px;color:#8A8A86">' +
      W.ic('search', '#5C5C58', 18) + '<span style="flex:1">Make a wish…</span>' + W.ic('cam', '#5C5C58', 20) + '</div></div>';
  },
  nav() {
    return '<div class="u-nav"><span class="on">' + W.ic('home', 'currentColor', 22) + 'Home</span><span>' + W.ic('save', 'currentColor', 22) + 'Wishlist</span><span>' + W.ic('people', 'currentColor', 22) + 'People</span><span>' + W.ic('me', 'currentColor', 22) + 'Settings</span></div>';
  },
  strip() { return '<div class="u-strip"><span>Your showroom · tuned to <b>The Understated Minimalist</b></span><i>Tune</i></div>'; },
  fab(cls, bottom) { return '<div class="u-fab ' + (cls || '') + '" style="bottom:' + (bottom || 92) + 'px">' + W.ic('genie', '#FFFFFF', 26) + '</div>'; },
  finger(cls) { return '<div class="fing ' + cls + '"><div class="fing-r"></div></div>'; },
  // the finger: where it is, how visible, how hard it presses (0-1), and the ring a tap leaves (0-1)
  touch(el, x, y, op, press, ring) {
    el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (1 - 0.2 * press).toFixed(3) + ')';
    el.style.opacity = op.toFixed(3);
    const r = el.firstChild, k = Math.max(0, Math.min(1, ring));
    r.style.opacity = k > 0 && k < 1 ? (1 - k).toFixed(3) : 0;
    r.style.transform = 'scale(' + (1 + k * 1.5).toFixed(3) + ')';
  },
  // a tap at time a: press dips in and out over 0.3 s and the ring spreads after it
  tap(t, a) { const p = Math.max(0, 1 - Math.abs(t - a - 0.12) / 0.14); return { press: p, ring: (t - a - 0.1) / 0.5 }; },
  ease(x) { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; },
  // a callout on the right of the phone, with a leader to a point on the screen
  call(id, y, ax, ay) {
    const p = W.P(ax, ay);
    return '<g class="' + id + '"><path d="M1560 ' + y + ' L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + '" style="fill:none;stroke:var(--accent);stroke-width:3;stroke-dasharray:700;stroke-dashoffset:700"/><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="0" style="fill:var(--accent)"/></g>';
  },
  show(g, card, t, a, b) {
    const k = W.ease((t - a) / 0.5), o = b == null ? 1 : Math.max(0, Math.min(1, (b - t) / 0.4));
    card.style.opacity = (k * o).toFixed(3);
    card.style.transform = 'translateX(' + ((1 - k) * 26).toFixed(1) + 'px)';
    if (g) { g.style.opacity = o.toFixed(3); g.firstChild.style.strokeDashoffset = (700 * (1 - k)).toFixed(1); g.lastChild.setAttribute('r', (9 * k).toFixed(2)); }
  },
  hl(el, t, a, b) { const k = W.ease((t - a) / 0.35), o = b == null ? 1 : Math.max(0, Math.min(1, (b - t) / 0.35)); el.style.opacity = (k * o).toFixed(3); el.style.transform = 'scale(' + (1.06 - 0.06 * k).toFixed(3) + ')'; },
  // the pieces, drawn once: each sits in a 200 x 200 box centred on (0,0)
  cap(w) {
    return '<svg viewBox="-100 -100 200 200" width="' + (w || 220) + '" height="' + (w || 220) + '"><ellipse cx="0" cy="62" rx="80" ry="12" style="fill:#000000;opacity:.4"/><path d="M-66 30 Q-66 -52 0 -56 Q66 -52 66 30 Z" style="fill:#262626"/><path d="M-66 30 Q-66 -52 0 -56 Q-22 -10 -26 30 Z" style="fill:#363636"/><path d="M0 -56 Q-6 -10 -4 30 M0 -56 Q34 -14 40 30" style="fill:none;stroke:#4A4A4A;stroke-width:2"/><circle cx="0" cy="-56" r="5" style="fill:#4A4A4A"/><path d="M-8 26 Q50 18 94 34 Q50 46 -8 40 Z" style="fill:#1A1A1A"/><path d="M-52 6 h36" style="stroke:#7CFF6B;stroke-width:3"/></svg>';
  },
  tee(w, c) {
    return '<svg viewBox="-100 -100 200 200" width="' + (w || 220) + '" height="' + (w || 220) + '"><ellipse cx="0" cy="90" rx="72" ry="9" style="fill:#000000;opacity:.4"/><path d="M-38 -70 Q0 -56 38 -70 L70 -54 L96 40 L76 46 L54 -20 L52 82 H-52 L-54 -20 L-76 46 L-96 40 L-70 -54 Z" style="fill:' + (c || '#2A2A2A') + '"/><path d="M-38 -70 L-70 -54 L-96 40 L-86 43 L-60 -46 Z" style="fill:#353535"/><path d="M-14 -66 Q0 -54 14 -66" style="fill:none;stroke:#4A4A4A;stroke-width:3"/><path d="M-52 78 H52" style="stroke:#3A3A3A;stroke-width:6"/><path d="M-22 -22 h44" style="stroke:#7CFF6B;stroke-width:3"/></svg>';
  },
  jacket(w) {
    return '<svg viewBox="-100 -100 200 200" width="' + (w || 220) + '" height="' + (w || 220) + '"><ellipse cx="0" cy="90" rx="74" ry="9" style="fill:#000000;opacity:.4"/><path d="M-34 -72 L34 -72 L72 -50 L94 44 L72 50 L56 -6 L56 84 H-56 L-56 -6 L-72 50 L-94 44 L-72 -50 Z" style="fill:#1F1F1F"/><path d="M-34 -72 L-72 -50 L-94 44 L-84 47 L-62 -42 Z" style="fill:#2C2C2C"/><path d="M-34 -72 L0 -40 L34 -72" style="fill:#2E2E2E"/><path d="M0 -40 V84" style="stroke:#7A7A7A;stroke-width:2.5"/><path d="M-44 22 h24 M20 22 h24" style="stroke:#3C3C3C;stroke-width:4"/><path d="M-56 74 H56" style="stroke:#333333;stroke-width:8"/></svg>';
  },
  belt(w) {
    return '<svg viewBox="-100 -100 200 200" width="' + (w || 230) + '" height="' + (w || 230) + '"><ellipse cx="0" cy="62" rx="86" ry="10" style="fill:#000000;opacity:.16"/><path d="M-80 30 Q0 -76 80 30" style="fill:none;stroke:#1F3F6B;stroke-width:28;stroke-linecap:round"/><path d="M-80 30 Q0 -76 80 30" style="fill:none;stroke:#F2F2F2;stroke-width:22;stroke-dasharray:3 11"/><path d="M-80 30 Q0 -76 80 30" style="fill:none;stroke:#E9B949;stroke-width:16;stroke-dasharray:2 17;stroke-dashoffset:7"/><rect x="-106" y="18" width="40" height="36" rx="6" style="fill:none;stroke:#8A8F96;stroke-width:6"/><path d="M-86 22 v28" style="stroke:#8A8F96;stroke-width:4"/></svg>';
  },
  // Up-fuse's cover: the next room, as it slides in from the right
  upCover(kit, cls) {
    return '<div class="' + cls + '" style="position:absolute;inset:0;background:#F4F4F2">' + W.hdr(kit, false) +
      '<div class="u-room" style="left:12px;top:75px;width:352px;height:685px;background:#ECEAE4;color:#1D1D1B;padding:16px 20px;display:flex;flex-direction:column">' + W.dots(1, 8, 'lt') +
      '<div style="margin-top:14px;font-size:11px;letter-spacing:1px;font-weight:600;color:#5C5C58">ROOM 2 OF 8 · 4 PIECES</div>' +
      '<div class="u-serif" style="margin:6px 0 4px;font-size:36px;font-weight:600;line-height:1.1">Up-fuse</div>' +
      '<div style="font-size:13px;line-height:1.5;color:#4A4A46;max-width:260px">Sustainable bags and accessories made in Egypt from recycled plastic.</div>' +
      '<div class="u-chip" style="margin-top:12px;background:rgba(0,0,0,.05)">' + W.ic('star', '#C2541F', 16) + '<span><b>In your feed because</b> you ranked Ethical and sustainable first</span></div>' +
      '<div class="u-hero" style="flex:1;margin-top:14px;border-color:#BDB8AD">' + W.belt() + '</div></div>' +
      '<div class="u-peek" style="top:75px;height:685px;background:#D9D6CE"></div>' + W.fab('', 92) + W.nav() + '</div>';
  },
};
