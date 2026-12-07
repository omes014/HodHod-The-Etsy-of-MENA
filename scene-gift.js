const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('gift', {
  init(kit) {
    const thumbs = [
      '<svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" style="fill:#F3E6DA"/><rect x="12" y="22" width="40" height="26" rx="5" style="fill:#D9B58C"/><path d="M12 27 L32 38 L52 27 V22 H12 Z" style="fill:#C49A6C"/><path d="M20 40h4M28 42h4M36 40h4" style="stroke:#9A1B21;stroke-width:2"/></svg>',
      '<svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" style="fill:#E9EEF0"/><rect x="14" y="14" width="36" height="36" rx="6" style="fill:#2E5E6B"/><path d="M20 32h24M32 20v24M24 24l16 16M40 24L24 40" style="stroke:#E9B949;stroke-width:2"/></svg>',
      '<svg width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" style="fill:#F2EEE4"/><rect x="26" y="10" width="12" height="40" rx="2" style="fill:#C9A24A"/><path d="M32 50 v8" style="stroke:#9A1B21;stroke-width:2"/></svg>'];
    const row = (i, brand, name, price) => '<div style="display:flex;gap:12px;align-items:center;padding:10px;border-radius:14px;background:#FFFFFF">' + thumbs[i] +
      '<div style="flex:1;font-size:12px;line-height:1.4"><div style="color:#5C5C58">' + brand + '</div><b style="font-size:13px">' + name + '</b><div style="font-weight:700;margin-top:2px">' + price + '</div></div>' +
      '<span class="u-circ gift-s' + i + '" style="width:44px;height:44px;border-color:#D6D6D2;flex:none">' + W.ic('save', '#1D1D1B', 18) + '<span class="gift-sf' + i + '" style="position:absolute;inset:-1.5px;border-radius:22px;background:#C81E26;display:flex;align-items:center;justify-content:center;opacity:0">' + W.ic('save', '#FFFFFF', 18, '#FFFFFF') + '</span></span></div>';
    const screen = W.hdr(kit, false) +
      '<div class="u-room" style="left:12px;top:75px;width:344px;height:648px;background:#FFF4EF;padding:16px 18px;display:flex;flex-direction:column;gap:12px">' + W.dots(3, 8, 'hh') +
      '<div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:11px;letter-spacing:1px;font-weight:700;color:#C81E26">GIFT ROOM · ROOM 4 OF 8</span><span style="font-size:12px;font-weight:600;color:#5C5C58">Skip →</span></div>' +
      '<div class="u-disp" style="font-size:26px;font-weight:800;line-height:1.12">Salma\'s birthday is in 12 days</div>' +
      '<div style="display:flex;gap:6px;font-size:12px;font-weight:600"><span style="padding:5px 10px;border-radius:12px;background:#FBE9E3;color:#9A1B21">Sister</span><span style="padding:5px 10px;border-radius:12px;background:#EFEFEC">Embroidery</span><span style="padding:5px 10px;border-radius:12px;background:#EFEFEC">Oriental aesthetic</span></div>' +
      '<div style="font-size:13px;line-height:1.5;color:#4A4A46">Three picks from today\'s brands, because you noted: “She kept photographing the embroidery stalls in Khan el-Khalili.”</div>' +
      '<div style="display:flex;flex-direction:column;gap:10px">' + row(0, 'Brand A', 'Embroidered linen clutch', 'EGP 1,400') + row(1, 'Brand B', 'Tatreez cushion cover', 'EGP 850') + row(2, 'Brand C', 'Brass bookmark', 'EGP 300') + '</div>' +
      '<div style="font-size:13px;font-weight:700;color:#C81E26">More ideas for Salma →</div></div>' +
      '<div class="u-peek" style="top:87px;height:624px;background:#ECEAE4"></div>' + W.strip() + W.fab('', 129) + W.nav();
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(screen + W.finger('gift-f'), 'gift-ph') +
      '<svg class="art" viewBox="0 0 1920 1080">' + W.call('gift-l1', 260, 300, 270) + W.call('gift-l2', 560, 314, 360) + '</svg>' +
      '<div class="call gift-c1" style="top:226px">Built from her taste tags and your notes</div>' +
      '<div class="call gift-c2" style="top:526px">Saved to Salma in People</div>' +
      '<div class="words" style="left:120px;top:280px;width:830px"><p class="step gift-step">In the feed · Gift room</p><h2 class="line gift-line">Gifts for your people</h2><p class="sub gift-sub">When someone saved in People has an occasion soon, a gift room joins the feed, around room 4.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { f: q('.gift-f'), s0: q('.gift-s0'), sf0: q('.gift-sf0'), ph: q('.gift-ph'), g1: q('.gift-l1'), c1: q('.gift-c1'), g2: q('.gift-l2'), c2: q('.gift-c2'), step: q('.gift-step'), line: q('.gift-line'), sub: q('.gift-sub') });
  },
  render(t) {
    const tp = W.tap(t, 1.7), p = W.path([[1.0, 230, 620], [1.6, 314, 360]], t);
    W.touch(this.f, p[0], p[1], seg(t, 1.0, 1.2) * (1 - seg(t, 2.3, 2.6)), tp.press, tp.ring);
    this.sf0.style.opacity = eo(seg(t, 1.8, 2.0)).toFixed(3);
    this.s0.style.transform = 'scale(' + (1 + 0.14 * Math.sin(Math.PI * seg(t, 1.8, 2.2))).toFixed(3) + ')';
    this.ph.style.transform = 'scale(' + (1.06 + 0.004 * Math.sin(t * 1.9)).toFixed(4) + ')';
    W.show(this.g1, this.c1, t, 0.6);
    W.show(this.g2, this.c2, t, 2.1);
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
