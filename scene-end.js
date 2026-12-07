const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('end', {
  init(kit) {
    const bub = (cls, label) => '<span class="u-pill ' + cls + '" style="position:relative;overflow:hidden">' + label + '</span>';
    const screen = '<div class="end-a" style="position:absolute;inset:0;background:#F4F4F2">' + W.hdr(kit, true) +
      '<div class="u-room end-card" style="left:12px;top:75px;width:344px;height:685px;background:#111111;color:#F2F2F2"><div class="end-move" style="position:absolute;inset:0">' +
      '<div class="u-bar" style="position:absolute;left:18px;right:18px;top:18px"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div>' +
      '<div class="u-mono" style="position:absolute;left:18px;top:35px;font-size:11px;letter-spacing:1px;color:#9A9A9A">END OF ROOM · 5 / 5 SEEN</div>' +
      '<div class="u-mono" style="position:absolute;left:18px;top:55px;font-size:22px;font-weight:700">Barraserb</div>' +
      '<div style="position:absolute;left:18px;top:94px;display:flex;gap:16px;font-size:13px;font-weight:600"><span style="color:#7CFF6B">See all pieces →</span><span>Follow brand</span></div>' +
      '<div style="position:absolute;left:18px;right:18px;top:125px;padding:16px;background:#FFFFFF;border-radius:18px;display:flex;flex-direction:column;align-items:flex-start;gap:8px;color:#1D1D1B">' +
      bub('end-b1', 'More like Barraserb') + '<span class="u-pill end-b2" style="position:relative;overflow:hidden">Less streetwear<span class="end-on" style="position:absolute;inset:0;background:#1D1D1B;color:#FFFFFF;display:flex;align-items:center;justify-content:center;gap:6px;opacity:0">' + W.ic('check', '#FFFFFF', 14) + '<span>Less streetwear</span></span></span>' + bub('end-b3', 'Just gifts today') + '</div>' +
      '<div style="position:absolute;left:18px;right:18px;top:612px;display:flex;align-items:center;gap:12px"><svg width="44" height="44" viewBox="0 0 44 44" style="flex:none"><circle cx="22" cy="22" r="19" style="fill:none;stroke:#3A3A3A;stroke-width:3"/><circle class="end-ring" cx="22" cy="22" r="19" transform="rotate(-90 22 22)" style="fill:none;stroke:#ECEAE4;stroke-width:3;stroke-dasharray:120;stroke-dashoffset:120"/><path d="M15 22h13M24 17l5 5-5 5" style="fill:none;stroke:#ECEAE4;stroke-width:2"/></svg><span style="display:flex;flex-direction:column;gap:2px;font-size:11px;line-height:1.35;color:#BDBDBD"><b style="font-size:13px;color:#F2F2F2">Keep scrolling to enter Up-fuse</b>The ring fills as you pull; let go past full</span></div></div></div>' +
      '<div class="u-peek end-peek" style="top:87px;height:661px;width:26px"></div>' + W.fab('', 92) + '</div>';
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(screen + W.upCover(kit, 'end-b') + W.nav() + W.finger('end-f'), 'end-ph') +
      '<svg class="art" viewBox="0 0 1920 1080">' + W.call('end-l1', 300, 250, 278) + W.call('end-l2', 760, 52, 712) + '</svg>' +
      '<div class="call end-c1" style="top:266px">Steer what comes next</div>' +
      '<div class="call end-c2" style="top:726px">Pull until the ring fills</div>' +
      '<div class="mv end-mv" style="left:1572px;top:470px">' + W.ic('up', 'var(--ground)', 30) + '<span>Keep scrolling</span></div>' +
      '<div class="words" style="left:120px;top:270px;width:830px"><p class="step end-step">Move 4 · Scroll past the end</p><h2 class="line end-line">Steer, then pull through</h2><p class="sub end-sub">The bubbles tune tomorrow\'s rooms. Pull until the ring fills and let go: the next room slides in from the right.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { a: q('.end-a'), b: q('.end-b'), mv2: q('.end-move'), ring: q('.end-ring'), peek: q('.end-peek'), on: q('.end-on'), b2: q('.end-b2'), f: q('.end-f'), mv: q('.end-mv'),
      g1: q('.end-l1'), c1: q('.end-c1'), g2: q('.end-l2'), c2: q('.end-c2'), step: q('.end-step'), line: q('.end-line'), sub: q('.end-sub') });
    this.belt = this.b.querySelector('.u-hero svg');
  },
  render(t) {
    // tap a bubble
    const tp = W.tap(t, 1.4), go = t < 2.3;
    // then pull: the page stretches against the finger, the ring fills, the next room's edge widens
    const pull = eio(seg(t, 2.9, 5.8)), fill = seg(t, 3.0, 5.6), slide = eio(seg(t, 6.1, 6.9));
    let p;
    if (go) p = W.path([[0.7, 230, 420], [1.3, 119, 278]], t);
    else p = [200, lerp(640, 430, pull)];
    const op = go ? seg(t, 0.7, 0.9) * (1 - seg(t, 1.9, 2.2)) : seg(t, 2.5, 2.8) * (1 - seg(t, 6.0, 6.25));
    W.touch(this.f, p[0], p[1], op, go ? tp.press : seg(t, 2.7, 2.9) * (1 - seg(t, 5.95, 6.05)), go ? tp.ring : 0);
    this.on.style.opacity = eo(seg(t, 1.5, 1.7)).toFixed(3);
    this.b2.style.transform = 'scale(' + (1 - 0.05 * tp.press).toFixed(3) + ')';
    const back = 1 - eio(seg(t, 6.0, 6.4));
    this.mv2.style.transform = 'translateY(' + (-70 * pull * back).toFixed(1) + 'px)';
    this.ring.style.strokeDashoffset = (120 * (1 - fill)).toFixed(1);
    this.peek.style.width = (26 + 34 * fill * back).toFixed(1) + 'px';
    this.a.style.transform = 'translateX(' + (-390 * slide).toFixed(1) + 'px)';
    this.b.style.transform = 'translateX(' + (390 * (1 - slide)).toFixed(1) + 'px)';
    this.b.style.visibility = slide > 0 ? 'visible' : 'hidden';
    this.belt.style.transform = 'rotate(' + (4 * Math.sin(t * 1.3)).toFixed(2) + 'deg)';
    W.show(this.g1, this.c1, t, 0.6, 2.9);
    W.show(this.g2, this.c2, t, 3.0, 6.1);
    this.mv.style.opacity = (eo(seg(t, 2.6, 3.0)) * (1 - seg(t, 6.0, 6.4))).toFixed(3);
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
