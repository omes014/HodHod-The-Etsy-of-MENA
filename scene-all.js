const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('all', {
  init(kit) {
    const card = (svg, name, price) => '<div style="display:flex;flex-direction:column;gap:6px"><div style="height:150px;border-radius:14px;border:1.5px dashed #4A4A4A;display:flex;align-items:center;justify-content:center;overflow:hidden">' + svg + '</div><div style="font-size:12px">' + name + '</div><div class="u-mono" style="font-size:14px;font-weight:700">' + price + '</div></div>';
    const grid = '<div class="all-grid" style="position:absolute;inset:0;background:#111111;color:#F2F2F2;opacity:0">' +
      '<div style="position:absolute;left:8px;right:12px;top:10px;height:44px;display:flex;align-items:center;justify-content:space-between"><span style="width:44px;height:44px;display:flex;align-items:center;justify-content:center">' + W.ic('back', '#F2F2F2', 22) + '</span><span style="font-size:12px;color:#A8A8A8">All pieces</span><span style="width:44px"></span></div>' +
      '<div style="position:absolute;left:20px;right:20px;top:62px;display:flex;flex-direction:column;gap:8px"><div class="u-mono" style="font-size:34px;font-weight:700">Barraserb</div><div class="u-mono" style="font-size:12px;line-height:1.5;color:#BDBDBD">Cairo streetwear. Caps, longsleeves, hoodies and jackets.</div>' +
      '<div style="display:flex;gap:10px;margin-top:4px"><span class="u-btn" style="height:40px;padding:0 18px;background:#F2F2F2;color:#111111;font-size:13px">Follow</span><span class="u-btn" style="height:40px;padding:0 18px;border:1.5px solid #4A4A4A;font-size:13px;font-weight:600">Brand story</span></div>' +
      '<div style="display:flex;gap:8px;margin-top:6px;font-size:13px;font-weight:600"><span style="padding:7px 14px;border-radius:16px;background:#F2F2F2;color:#111111">All</span><span style="padding:7px 14px;border-radius:16px;border:1px solid #3A3A3A">Caps</span><span style="padding:7px 14px;border-radius:16px;border:1px solid #3A3A3A">Longsleeves</span><span style="padding:7px 14px;border-radius:16px;border:1px solid #3A3A3A">Jackets</span></div></div>' +
      '<div style="position:absolute;left:20px;right:20px;top:300px;display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:14px 12px">' +
      card(W.cap(140), 'BRSRB Matchday Cap', 'EGP 750') + card(W.tee(140), 'Fang Longsleeve', 'EGP 925') + card(W.jacket(140), 'Jacket', 'EGP 6,250') + card(W.tee(140, '#333333'), 'Hoodie', 'EGP [price]') + '</div></div>';
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(W.room(kit, 'all') + grid + W.finger('all-f'), 'all-ph') +
      '<svg class="art" viewBox="0 0 1920 1080">' + W.call('all-l1', 250, 34, 32) + W.call('all-l2', 640, 300, 420) + '</svg>' +
      '<div class="call all-c1" style="top:216px">Back returns to the feed</div>' +
      '<div class="call all-c2" style="top:606px">Every piece, in one grid</div>' +
      '<div class="mv all-mv" style="left:1572px;top:420px">' + W.ic('tap', 'var(--ground)', 30) + '<span>Tap See all</span></div>' +
      '<div class="words" style="left:120px;top:300px;width:830px"><p class="step all-step">Move 6 · See all</p><h2 class="line all-line">Open the whole brand</h2><p class="sub all-sub">Every piece the brand sells, with Follow and its story.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.o = W.grab(kit, 'all');
    Object.assign(this, { grid: q('.all-grid'), link: q('.all-all'), f: q('.all-f'), mv: q('.all-mv'), g1: q('.all-l1'), c1: q('.all-c1'), g2: q('.all-l2'), c2: q('.all-c2'), step: q('.all-step'), line: q('.all-line'), sub: q('.all-sub') });
  },
  render(t) {
    W.pieces(this.o, 1, t);
    const tp = W.tap(t, 1.0), p = W.path([[0.4, 240, 740], [0.9, 120, 664]], t);
    W.touch(this.f, p[0], p[1], seg(t, 0.4, 0.6) * (1 - seg(t, 1.3, 1.5)), tp.press, tp.ring);
    this.link.style.opacity = (1 - 0.4 * tp.press).toFixed(3);
    const k = eio(seg(t, 1.25, 1.85));
    this.grid.style.opacity = k.toFixed(3);
    this.grid.style.transform = 'translateY(' + (60 * (1 - k)).toFixed(1) + 'px)';
    W.show(this.g2, this.c2, t, 2.0);
    W.show(this.g1, this.c1, t, 2.8);
    this.mv.style.opacity = (eo(seg(t, 0.3, 0.7)) * (1 - seg(t, 1.8, 2.2))).toFixed(3);
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
