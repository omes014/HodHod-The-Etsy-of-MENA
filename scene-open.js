const { seg, eo, eio, lerp, TextFx } = kit;
Object.assign(W, {
  // the home feed as it opens: the first brand room's cover, the strip, the genie button and the tabs
  home(kit, p) {
    return W.homeHdr(kit) +
      '<div class="u-room" style="left:12px;top:126px;width:352px;height:597px;background:#111111;color:#F2F2F2;padding:16px 20px;display:flex;flex-direction:column">' + W.dots(0, 8) +
      '<div class="u-mono" style="margin-top:14px;font-size:11px;letter-spacing:1px;color:#9A9A9A">ROOM 1 OF 8 · 5 PIECES</div>' +
      '<div class="u-mono" style="margin:6px 0 4px;font-size:36px;font-weight:700;line-height:1.05">Barraserb</div>' +
      '<div class="u-mono" style="font-size:12px;line-height:1.5;color:#BDBDBD;max-width:240px">Cairo streetwear. Caps, longsleeves, hoodies and jackets.</div>' +
      '<div class="u-chip" style="margin-top:12px">' + W.ic('star', '#FF8A50', 16) + '<span><b>In your feed because</b> you liked [Brand A] and [Brand B]</span></div>' +
      '<div class="u-hero" style="flex:1;margin:14px 0"><div class="' + p + '-spin">' + W.cap(200) + '</div></div>' +
      '<div style="display:flex;flex-direction:column;gap:6px;font-size:12px;color:#BDBDBD"><span>↓ Scroll to walk in</span><span>← Swipe for the next brand</span></div></div>' +
      '<div class="u-peek" style="top:126px;height:597px"></div>' + W.strip() + W.fab(p + '-fab', 129) + W.nav();
  },
});
kit.scene('open', {
  init(kit) {
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' + W.phone(W.home(kit, 'open'), 'open-ph') +
      '<div class="words" style="left:120px;top:300px;width:830px"><p class="step open-step">HodHod · Home feed demo</p><h1 class="line open-line">Every move from the home feed</h1><p class="sub open-sub">The showroom wireframes, one gesture at a time, for the build team.</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { ph: q('.open-ph'), spin: q('.open-spin'), step: q('.open-step'), line: q('.open-line'), sub: q('.open-sub') });
  },
  render(t) {
    const k = eo(seg(t, -0.6, 0.9));
    this.ph.style.opacity = k.toFixed(3);
    this.ph.style.transform = 'translateY(' + lerp(60, 0, k).toFixed(1) + 'px) scale(' + lerp(1.05, 1.07, eio(seg(t, 0, 4))).toFixed(4) + ')';
    this.spin.style.transform = 'scaleX(' + Math.cos(t * 0.8).toFixed(3) + ')';
    this.step.style.opacity = eo(seg(t, -0.4, 0.3)).toFixed(3);
    TextFx.fadeFromRight(this.line, t, -0.3);
    this.sub.style.opacity = eo(seg(t, 1.1, 1.7)).toFixed(3);
  },
});
