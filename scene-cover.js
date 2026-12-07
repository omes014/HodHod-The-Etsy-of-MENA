const { seg, eo, TextFx } = kit;
kit.scene('cover', {
  init(kit) {
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(W.home(kit, 'cover'), 'cover-ph') +
      '<svg class="art cover-leads" viewBox="0 0 1920 1080">' + W.call('cover-l1', 170, 195, 83) + W.call('cover-l2', 300, 62, 145) + W.call('cover-l3', 430, 300, 298) + W.call('cover-l4', 580, 381, 430) + W.call('cover-l5', 790, 335, 686) + '</svg>' +
      '<div class="call cover-c1" style="top:136px">Search stays on top</div>' +
      '<div class="call cover-c2" style="top:266px">Room 1 of 8 today</div>' +
      '<div class="call cover-c3" style="top:396px">Why this brand is here</div>' +
      '<div class="call cover-c4" style="top:546px">Next brand peeks in</div>' +
      '<div class="call cover-c5" style="top:756px">Genie on every screen</div>' +
      '<div class="words" style="left:120px;top:300px;width:830px"><p class="step cover-step">The cover</p><h2 class="line cover-line">Each brand gets a room</h2><p class="sub cover-sub">About 8 rooms a day, each in the brand\'s own look, picked for this shopper.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.spin = q('.cover-spin');
    this.ph = q('.cover-ph');
    this.calls = [1, 2, 3, 4, 5].map((i) => ({ g: q('.cover-l' + i), c: q('.cover-c' + i), at: 0.7 + (i - 1) * 0.9 }));
    Object.assign(this, { step: q('.cover-step'), line: q('.cover-line'), sub: q('.cover-sub') });
  },
  render(t) {
    this.spin.style.transform = 'scaleX(' + Math.cos((t + 4) * 0.8).toFixed(3) + ')';
    this.ph.style.transform = 'scale(' + (1.06 + 0.004 * Math.sin(t * 2.1)).toFixed(4) + ')';
    for (const k of this.calls) W.show(k.g, k.c, t, k.at);
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
