const { seg, eo, eio, lerp, TextFx } = kit;
Object.assign(W, {
  // inside Barraserb's room: one piece at a time, three of them stacked so a scene can hand one to the next
  room(kit, p) {
    const hero = (i, svg) => '<div class="' + p + '-h' + i + '" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><div class="' + p + '-t' + i + '">' + svg + '</div></div>';
    const info = (i, name, price, note) => '<div class="' + p + '-i' + i + '" style="position:absolute;left:20px;right:26px;top:453px;color:#F2F2F2"><div class="u-mono" style="font-size:15px;font-weight:700">' + name + '</div><div class="u-mono" style="font-size:26px;font-weight:700;margin-top:4px">' + price + '</div><div class="u-chip" style="margin-top:10px">' + W.ic('star', '#FF8A50', 16) + '<span>' + note + '</span></div></div>';
    return '<div class="' + p + '-room" style="position:absolute;inset:0;background:#111111">' + W.hdr(kit, true) +
      '<div style="position:absolute;left:20px;right:26px;top:75px;display:flex;justify-content:space-between;align-items:center;color:#F2F2F2"><span class="u-mono" style="font-size:14px;font-weight:700">Barraserb</span><span class="u-skip ' + p + '-skip">Skip to <span class="u-serif" style="font-size:13px">Up-fuse</span>' + W.ic('right', '#1D1D1B', 14) + '</span></div>' +
      '<div class="u-bar ' + p + '-bar" style="position:absolute;left:20px;right:26px;top:121px"><i></i><i></i><i></i><i></i><i></i></div>' +
      '<div class="u-hero" style="position:absolute;left:20px;right:26px;top:138px;height:300px">' + hero(0, W.cap()) + hero(1, W.tee()) + hero(2, W.jacket()) + '</div>' +
      info(0, 'BRSRB Matchday Cap — Black', 'EGP 750', 'Genie: only sold direct by the maker, so this is the price everywhere.') +
      info(1, 'Fang Longsleeve', 'EGP 925', 'Genie: the same muted palette as the brands you liked.') +
      info(2, 'Jacket — Black', 'EGP 6,250', 'Genie: made in Cairo, like everything in this room.') +
      '<div style="position:absolute;left:20px;top:591px;display:flex;gap:10px"><span class="u-circ ' + p + '-heart">' + W.ic('heart', '#F2F2F2', 20) + '<span class="' + p + '-hf" style="position:absolute;inset:-1.5px;border-radius:23px;background:#2A1416;display:flex;align-items:center;justify-content:center;opacity:0">' + W.ic('heart', '#E5242D', 20, '#E5242D') + '</span></span>' +
      '<span class="u-circ ' + p + '-save">' + W.ic('save', '#F2F2F2', 20) + '<span class="' + p + '-sf" style="position:absolute;inset:-1.5px;border-radius:23px;background:#F2F2F2;display:flex;align-items:center;justify-content:center;opacity:0">' + W.ic('save', '#111111', 20, '#111111') + '</span></span>' +
      '<span class="u-btn ' + p + '-view" style="width:150px;background:#F2F2F2;color:#111111">View piece</span></div>' +
      '<div class="' + p + '-all" style="position:absolute;left:20px;top:655px;font-size:13px;font-weight:600;color:#7CFF6B">See all of Barraserb\'s pieces →</div></div>' +
      '<div class="u-peek ' + p + '-peek" style="top:75px;height:609px"></div>' + W.fab(p + '-fab', 92) + W.nav();
  },
  // which piece shows: f runs 0 to 2 across the room; each layer fades and slides by its distance from f
  pieces(o, f, t) {
    for (let j = 0; j < 3; j++) {
      const d = f - j, op = Math.max(0, 1 - Math.abs(d) * 1.4);
      o.h[j].style.opacity = op.toFixed(3); o.h[j].style.transform = 'translateY(' + (-d * 80).toFixed(1) + 'px)';
      o.i[j].style.opacity = op.toFixed(3); o.i[j].style.transform = 'translateY(' + (-d * 40).toFixed(1) + 'px)';
      o.s[j].style.transform = 'scaleX(' + Math.cos(t * 0.9 + j).toFixed(3) + ')';
    }
    const n = Math.round(f) + 1;
    o.bar.forEach((b, i) => { b.className = i < n ? 'on' : ''; });
  },
  grab(kit, p) { const q = (s) => kit.stage.querySelector(s); return { h: [0, 1, 2].map((i) => q('.' + p + '-h' + i)), i: [0, 1, 2].map((i) => q('.' + p + '-i' + i)), s: [0, 1, 2].map((i) => q('.' + p + '-t' + i)), bar: Array.from(q('.' + p + '-bar').children) }; },
});
kit.scene('walk', {
  init(kit) {
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(W.room(kit, 'walk') + W.finger('walk-f'), 'walk-ph') +
      '<svg class="art" viewBox="0 0 1920 1080">' + W.call('walk-l1', 230, 200, 122) + '</svg><div class="call walk-c1" style="top:196px">The bar shows pieces left</div>' +
      '<div class="mv walk-mv" style="left:1572px;top:470px">' + W.ic('up', 'var(--ground)', 30) + '<span>Scroll down</span></div>' +
      '<div class="words" style="left:120px;top:280px;width:830px"><p class="step walk-step">Move 1 · Scroll down</p><h2 class="line walk-line">Walk through the room</h2><p class="sub walk-sub">One piece holds the screen and turns, then the next swaps in. They are this brand\'s best matches for the shopper.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.o = W.grab(kit, 'walk');
    Object.assign(this, { f: q('.walk-f'), mv: q('.walk-mv'), g1: q('.walk-l1'), c1: q('.walk-c1'), step: q('.walk-step'), line: q('.walk-line'), sub: q('.walk-sub') });
  },
  render(t) {
    const f = eio(seg(t, 2.0, 2.6)) + eio(seg(t, 5.0, 5.6));
    W.pieces(this.o, f, t);
    const a = t < 4 ? 1.5 : 4.5, k = eio(seg(t, a + 0.2, a + 1.0));
    const op = seg(t, a, a + 0.2) * (1 - seg(t, a + 1.05, a + 1.3));
    const press = seg(t, a + 0.08, a + 0.2) * (1 - seg(t, a + 0.95, a + 1.05));
    W.touch(this.f, 230, lerp(580, 260, k), op, press, 0);
    this.mv.style.opacity = eo(seg(t, 1.2, 1.6)).toFixed(3);
    this.mv.style.transform = 'translateY(' + (-10 * Math.sin(Math.PI * seg(t, a + 0.2, a + 1.0))).toFixed(1) + 'px)';
    W.show(this.g1, this.c1, t, 2.8);
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
