const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('swipe', {
  init(kit) {
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' +
      W.phone('<div class="swipe-a" style="position:absolute;inset:0">' + W.room(kit, 'swipe') + '</div>' + W.upCover(kit, 'swipe-b') + W.nav() + W.finger('swipe-f'), 'swipe-ph') +
      '<svg class="art" viewBox="0 0 1920 1080">' + W.call('swipe-l1', 190, 304, 93) + W.call('swipe-l2', 620, 300, 450) + '</svg>' +
      '<div class="call swipe-c1" style="top:156px">Or tap Skip to Up-fuse</div>' +
      '<div class="call swipe-c2" style="top:586px">The next room comes in from the right</div>' +
      '<div class="mv swipe-mv" style="left:1572px;top:400px">' + W.ic('left', 'var(--ground)', 30) + '<span>Swipe sideways</span></div>' +
      '<div class="words" style="left:120px;top:300px;width:830px"><p class="step swipe-step">Move 3 · Swipe sideways</p><h2 class="line swipe-line">Jump to the next brand</h2><p class="sub swipe-sub">At any point in a room. Skip to Up-fuse does the same for anyone who doesn\'t think to swipe.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.o = W.grab(kit, 'swipe');
    Object.assign(this, { a: q('.swipe-a'), b: q('.swipe-b'), f: q('.swipe-f'), skip: q('.swipe-skip'), mv: q('.swipe-mv'), g1: q('.swipe-l1'), c1: q('.swipe-c1'), g2: q('.swipe-l2'), c2: q('.swipe-c2'),
      step: q('.swipe-step'), line: q('.swipe-line'), sub: q('.swipe-sub') });
    this.belt = this.b.querySelector('.u-hero svg');
  },
  render(t) {
    W.pieces(this.o, 1, t);
    const drag = eio(seg(t, 1.55, 2.15)), slide = eio(seg(t, 1.6, 2.4));
    W.touch(this.f, lerp(330, 50, drag), 380, seg(t, 1.3, 1.5) * (1 - seg(t, 2.15, 2.4)), seg(t, 1.42, 1.55) * (1 - seg(t, 2.1, 2.2)), 0);
    this.a.style.transform = 'translateX(' + (-390 * slide).toFixed(1) + 'px)';
    this.b.style.transform = 'translateX(' + (390 * (1 - slide)).toFixed(1) + 'px)';
    this.b.style.visibility = slide > 0 ? 'visible' : 'hidden';
    this.belt.style.transform = 'rotate(' + (4 * Math.sin(t * 1.3)).toFixed(2) + 'deg)';
    this.skip.style.boxShadow = '0 0 0 ' + (3 * Math.max(0, Math.sin(Math.PI * seg(t, 0.4, 1.4)))).toFixed(1) + 'px #ED6E31';
    W.show(this.g1, this.c1, t, 0.15, 2.0);
    W.show(this.g2, this.c2, t, 2.7);
    this.mv.style.opacity = eo(seg(t, 1.1, 1.5)).toFixed(3);
    this.mv.style.transform = 'translateX(' + (-14 * Math.sin(Math.PI * seg(t, 1.55, 2.15))).toFixed(1) + 'px)';
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
