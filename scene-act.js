const { seg, eo, eio, lerp, TextFx } = kit;
Object.assign(W, {
  // the finger's path through a list of [time, x, y] keys, eased, arcing a little between them
  path(keys, t) {
    if (t <= keys[0][0]) return [keys[0][1], keys[0][2]];
    for (let i = 1; i < keys.length; i++) {
      const a = keys[i - 1], b = keys[i];
      if (t <= b[0]) { const k = eio(seg(t, a[0], b[0])), arc = (a[1] !== b[1] || a[2] !== b[2]) ? -26 * Math.sin(Math.PI * k) : 0; return [lerp(a[1], b[1], k), lerp(a[2], b[2], k) + arc]; }
    }
    const z = keys[keys.length - 1]; return [z[1], z[2]];
  },
});
kit.scene('act', {
  init(kit) {
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(W.room(kit, 'act') + W.finger('act-f'), 'act-ph') +
      '<svg class="art" viewBox="0 0 1920 1080">' + W.call('act-l1', 520, 43, 614) + W.call('act-l2', 680, 99, 614) + W.call('act-l3', 860, 207, 614) + '</svg>' +
      '<div class="call act-c1" style="top:486px">Heart: a favourite</div>' +
      '<div class="call act-c2" style="top:646px">Save: goes to Wishlist</div>' +
      '<div class="call act-c3" style="top:826px">View piece: full details</div>' +
      '<div class="mv act-mv" style="left:1572px;top:300px">' + W.ic('tap', 'var(--ground)', 30) + '<span>Tap</span></div>' +
      '<div class="words" style="left:120px;top:300px;width:830px"><p class="step act-step">Move 2 · Tap</p><h2 class="line act-line">Heart, save or open a piece</h2><p class="sub act-sub">Hearts and saves also teach the feed what to show next.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.o = W.grab(kit, 'act');
    Object.assign(this, { f: q('.act-f'), hf: q('.act-hf'), sf: q('.act-sf'), heart: q('.act-heart'), save: q('.act-save'), view: q('.act-view'), mv: q('.act-mv'),
      g: [1, 2, 3].map((i) => q('.act-l' + i)), c: [1, 2, 3].map((i) => q('.act-c' + i)), step: q('.act-step'), line: q('.act-line'), sub: q('.act-sub') });
    this.keys = [[0.4, 170, 720], [0.95, 43, 614], [1.9, 43, 614], [2.35, 99, 614], [3.3, 99, 614], [3.8, 207, 614]];
  },
  render(t) {
    W.pieces(this.o, 1, t);
    const p = W.path(this.keys, t), taps = [1.05, 2.45, 3.9].map((a) => W.tap(t, a));
    const press = Math.max(taps[0].press, taps[1].press, taps[2].press);
    const ring = t < 2.2 ? taps[0].ring : t < 3.6 ? taps[1].ring : taps[2].ring;
    W.touch(this.f, p[0], p[1], seg(t, 0.4, 0.6) * (1 - seg(t, 4.6, 4.9)), press, ring);
    this.hf.style.opacity = eo(seg(t, 1.12, 1.35)).toFixed(3);
    this.heart.style.transform = 'scale(' + (1 + 0.18 * Math.sin(Math.PI * seg(t, 1.12, 1.5))).toFixed(3) + ')';
    this.sf.style.opacity = eo(seg(t, 2.52, 2.75)).toFixed(3);
    this.save.style.transform = 'scale(' + (1 + 0.14 * Math.sin(Math.PI * seg(t, 2.52, 2.9))).toFixed(3) + ')';
    this.view.style.transform = 'scale(' + (1 - 0.05 * taps[2].press).toFixed(3) + ')';
    this.view.style.background = t > 3.98 ? '#7CFF6B' : '#F2F2F2';
    [1.0, 2.4, 3.85].forEach((a, i) => W.show(this.g[i], this.c[i], t, a));
    this.mv.style.opacity = eo(seg(t, 0.4, 0.8)).toFixed(3);
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
