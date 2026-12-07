const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('caught', {
  init(kit) {
    const sec = 'background:#F7F7F5;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:10px';
    const lab = 'font-size:11px;letter-spacing:1px;font-weight:700;color:#5C5C58';
    const person = (cls, name, rel, when) => '<div style="display:flex;align-items:center;gap:10px"><span style="width:40px;height:40px;border-radius:20px;background:#E4E4E0;flex:none"></span><span style="flex:1;font-size:13px;line-height:1.4"><b>' + name + '</b> · ' + rel + '<span style="display:block;color:#5C5C58;font-size:12px">' + when + '</span></span><span class="' + cls + '" style="font-size:13px;font-weight:700;color:#C81E26">3 picks →</span></div>';
    const room = (label) => '<span class="u-btn" style="height:44px;border-radius:12px;border:1.5px solid #D6D6D2;background:#FFFFFF;font-size:13px;font-weight:600">' + label + '</span>';
    const dots = '<div class="u-dots hh"><i class="on" style="width:6px"></i><i class="on" style="width:6px"></i><i class="on" style="width:6px"></i><i class="on" style="width:6px"></i><i class="on" style="width:6px"></i><i class="on" style="width:6px"></i><i class="on" style="width:6px"></i><i class="on" style="width:6px"></i><span style="margin-left:6px;font-size:11px;font-weight:700;letter-spacing:1px;color:#C81E26;line-height:6px">END OF TODAY\'S SHOWROOM</span></div>';
    const screen = W.hdr(kit, false) + '<div style="position:absolute;left:0;top:87px;width:18px;height:624px;border-radius:0 14px 14px 0;background:#2A2A2A"></div>' +
      '<div class="u-room" style="left:26px;top:75px;width:352px;height:648px;background:#FFFFFF;border:1px solid #E4E4E0;padding:16px;display:flex;flex-direction:column;gap:14px">' + dots +
      '<div style="display:flex;align-items:center;gap:12px"><span style="width:40px;height:40px;border-radius:20px;background:#FBE9E3;display:flex;align-items:center;justify-content:center;flex:none">' + W.ic('check', '#C81E26', 20) + '</span><span><span class="u-disp" style="display:block;font-size:22px;font-weight:800">You\'re all caught up</span><span style="font-size:12px;color:#5C5C58">8 rooms today · a new showroom tomorrow</span></span></div>' +
      '<div style="' + sec + '"><span style="' + lab + '">GIFTS COMING UP</span>' + person('caught-go', 'Salma', 'Sister', 'Birthday in 12 days') + '<div style="height:1px;background:#E4E4E0"></div>' + person('', 'Nadine', 'Colleague', 'Farewell in 9 days') + '</div>' +
      '<div style="' + sec + '"><span style="' + lab + '">LOOKING FOR SOMETHING SPECIFIC?</span><div style="height:48px;border:1.5px solid #D6D6D2;border-radius:24px;padding:0 8px 0 14px;display:flex;align-items:center;gap:10px;box-sizing:border-box;background:#FFFFFF;font-size:14px;color:#8A8A86"><span style="flex:1">Tell genie your wish…</span><span style="width:34px;height:34px;border-radius:17px;background:linear-gradient(90deg,#E5242D,#ED6E31);display:flex;align-items:center;justify-content:center">' + W.ic('right', '#FFFFFF', 16) + '</span></div></div>' +
      '<div style="' + sec + '"><span style="' + lab + '">KEEP BROWSING: MORE ROOMS</span><div style="display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:8px">' + room('Fashion') + room('Beauty') + room('Artisan') + room('Home') + '</div></div></div>' + W.strip() + W.nav();
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(screen + W.finger('caught-f'), 'caught-ph') +
      '<svg class="art" viewBox="0 0 1920 1080">' + W.call('caught-l1', 230, 300, 250) + W.call('caught-l2', 470, 300, 410) + W.call('caught-l3', 720, 300, 560) + W.call('caught-l4', 940, 18, 420) + '</svg>' +
      '<div class="call caught-c1" style="top:196px">1. Gifts coming up</div>' +
      '<div class="call caught-c2" style="top:436px">2. The genie, into search</div>' +
      '<div class="call caught-c3" style="top:686px">3. More rooms, if wanted</div>' +
      '<div class="words" style="left:120px;top:260px;width:830px"><p class="step caught-step">After room 8 · All caught up</p><h2 class="line caught-line">The feed has an end</h2><p class="sub caught-sub">After the last room: gifts first, then the genie, then more rooms for anyone who wants to keep going.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { f: q('.caught-f'), go: q('.caught-go'), ph: q('.caught-ph'), step: q('.caught-step'), line: q('.caught-line'), sub: q('.caught-sub') });
    this.calls = [1, 2, 3].map((i) => ({ g: q('.caught-l' + i), c: q('.caught-c' + i), at: 0.7 + (i - 1) * 1.0 }));
    q('.caught-l4').style.display = 'none';
  },
  render(t) {
    for (const k of this.calls) W.show(k.g, k.c, t, k.at);
    const tp = W.tap(t, 4.3), p = W.path([[3.6, 230, 520], [4.2, 330, 236]], t);
    W.touch(this.f, p[0], p[1], seg(t, 3.6, 3.8) * (1 - seg(t, 4.9, 5.2)), tp.press, tp.ring);
    this.go.style.opacity = (1 - 0.4 * tp.press).toFixed(3);
    this.ph.style.transform = 'scale(' + (1.06 + 0.004 * Math.sin(t * 1.9)).toFixed(4) + ')';
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
