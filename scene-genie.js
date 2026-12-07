const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('genie', {
  init(kit) {
    const piece = '<div style="position:absolute;inset:0;background:#F4F4F2">' + W.hdr(kit, false) +
      '<div class="u-room" style="left:12px;top:75px;width:352px;height:685px;background:#ECEAE4;color:#1D1D1B;padding:16px 20px">' +
      '<div style="display:flex;justify-content:space-between;font-size:12px;color:#5C5C58"><b class="u-serif" style="font-size:15px;color:#1D1D1B">Up-fuse</b><span>Piece 1 of 4</span></div>' +
      '<div class="u-bar" style="margin-top:10px"><i style="background:#2E5E3A"></i><i style="background:#CFCBC2"></i><i style="background:#CFCBC2"></i><i style="background:#CFCBC2"></i></div>' +
      '<div class="u-hero" style="height:300px;margin-top:14px;border-color:#BDB8AD">' + W.belt(250) + '</div>' +
      '<div style="margin-top:14px;font-size:15px;font-weight:700">Sustain A Belt, Blue Confetti</div><div style="font-size:26px;font-weight:700;margin-top:4px">EGP 590</div>' +
      '<div class="u-chip" style="margin-top:10px;background:rgba(0,0,0,.05)">' + W.ic('star', '#C2541F', 16) + '<span>Genie: made from recycled plastic in Egypt.</span></div></div>' +
      '<div class="u-peek" style="top:75px;height:685px;background:#D9D6CE"></div>' + W.fab('genie-fab', 92) + W.nav() + '</div>';
    const chip = (label) => '<span class="u-pill">' + label + '</span>';
    const sheet = '<div class="genie-dim" style="position:absolute;inset:0;background:#141414;opacity:0"></div>' +
      '<div class="genie-sheet" style="position:absolute;left:0;right:0;bottom:0;height:520px;box-sizing:border-box;background:#FFFFFF;border-radius:26px 26px 0 0;padding:10px 20px 24px;display:flex;flex-direction:column;gap:14px">' +
      '<div style="align-self:center;width:40px;height:5px;border-radius:3px;background:#D6D6D2"></div>' +
      '<div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:17px;background:linear-gradient(90deg,#E5242D,#ED6E31);display:flex;align-items:center;justify-content:center">' + W.ic('genie', '#FFFFFF', 18) + '</span><span class="u-disp" style="font-size:22px;font-weight:800">What\'s the wish?</span></div>' +
      '<div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:#F4F4F2"><span style="width:40px;height:40px;border-radius:8px;background:#ECEAE4;flex:none"></span><span style="font-size:12px;line-height:1.4"><span style="color:#5C5C58;display:block">Asking about</span><b>Sustain A Belt · Up-fuse</b></span></div>' +
      '<div style="display:flex;flex-direction:column;gap:6px"><span style="font-size:12px;font-weight:600;color:#5C5C58">Tell genie in your own words</span><div style="height:78px;border:1.5px solid #D6D6D2;border-radius:14px;padding:12px 14px;box-sizing:border-box;font-size:14px"><span class="genie-type" style="display:inline-block;white-space:nowrap">Like this, but in black and under E£500</span></div></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px">' + chip('Cheaper elsewhere?') + chip('Similar from other brands') + chip('Good gift for someone?') + '</div>' +
      '<div style="margin-top:auto;display:flex;gap:10px"><span style="width:52px;height:52px;border-radius:26px;border:1.5px solid #D6D6D2;display:flex;align-items:center;justify-content:center;box-sizing:border-box;flex:none">' + W.ic('cam', '#1D1D1B', 22) + '</span><span class="u-btn genie-go" style="flex:1;height:52px;border-radius:26px;background:#C81E26;color:#FFFFFF;font-size:15px">Find it</span></div></div>';
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(piece + sheet + W.finger('genie-f'), 'genie-ph') +
      '<svg class="art" viewBox="0 0 1920 1080">' + W.call('genie-l1', 470, 250, 439) + W.call('genie-l2', 700, 330, 543) + '</svg>' +
      '<div class="call genie-c1" style="top:436px">It knows what\'s on screen</div>' +
      '<div class="call genie-c2" style="top:666px">Type it, or add a photo</div>' +
      '<div class="mv genie-mv" style="left:1572px;top:300px">' + W.ic('genie', 'var(--ground)', 30) + '<span>Tap the genie</span></div>' +
      '<div class="words" style="left:120px;top:290px;width:830px"><p class="step genie-step">Move 5 · Tap the genie</p><h2 class="line genie-line">Ask from anywhere</h2><p class="sub genie-sub">The genie already knows the piece on screen, so “like this, but in black” just works.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { dim: q('.genie-dim'), sheet: q('.genie-sheet'), type: q('.genie-type'), go: q('.genie-go'), fab: q('.genie-fab'), f: q('.genie-f'), mv: q('.genie-mv'),
      g1: q('.genie-l1'), c1: q('.genie-c1'), g2: q('.genie-l2'), c2: q('.genie-c2'), step: q('.genie-step'), line: q('.genie-line'), sub: q('.genie-sub') });
    this.text = this.type.textContent.length;
  },
  render(t) {
    const t1 = W.tap(t, 1.15), t2 = W.tap(t, 5.3);
    const p = W.path([[0.5, 240, 640], [1.05, 335, 723], [4.6, 335, 723], [5.15, 226, 794]], t);
    W.touch(this.f, p[0], p[1], seg(t, 0.5, 0.7) * (1 - seg(t, 1.5, 1.8)) + seg(t, 4.5, 4.7) * (1 - seg(t, 6.0, 6.3)), Math.max(t1.press, t2.press), t < 3 ? t1.ring : t2.ring);
    this.fab.style.transform = 'scale(' + (1 - 0.08 * t1.press).toFixed(3) + ')';
    const up = eio(seg(t, 1.35, 1.9));
    this.sheet.style.transform = 'translateY(' + (520 * (1 - up)).toFixed(1) + 'px)';
    this.dim.style.opacity = (0.45 * up).toFixed(3);
    const typed = kit.typist('x'.repeat(this.text), 2.3, 18).count(t) / this.text;
    this.type.style.clipPath = 'inset(0 ' + (100 - 100 * typed).toFixed(1) + '% 0 0)';
    this.go.style.transform = 'scale(' + (1 - 0.05 * t2.press).toFixed(3) + ')';
    this.go.style.opacity = (1 - 0.15 * t2.press).toFixed(3);
    W.show(this.g1, this.c1, t, 2.0);
    W.show(this.g2, this.c2, t, 3.3);
    this.mv.style.opacity = eo(seg(t, 0.4, 0.8)).toFixed(3);
    this.step.style.opacity = eo(seg(t, 0, 0.4)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, 0.1);
    this.sub.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(3);
  },
});
