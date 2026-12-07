const { seg, eo, eob, lerp, TextFx } = kit;
kit.scene('recap', {
  init(kit) {
    const tile = (i, icon, move, result) => '<div class="recap-t' + i + '" style="position:absolute;left:' + (120 + i * 430) + 'px;top:560px;width:400px;box-sizing:border-box;padding:32px 30px;border-radius:28px;background:#FFFFFF;box-shadow:0 14px 34px rgba(0,0,0,.07);display:flex;flex-direction:column;gap:16px">' +
      '<span style="width:72px;height:72px;border-radius:36px;background:var(--second);display:flex;align-items:center;justify-content:center">' + W.ic(icon, 'var(--ground)', 34) + '</span>' +
      '<span style="font-family:var(--display, var(--sans, system-ui, sans-serif));font-size:40px;font-weight:800;line-height:1.08">' + move + '</span><span style="font-size:28px;line-height:1.3;color:var(--ink2)">' + result + '</span></div>';
    kit.stage.append(kit.h('<div class="ground"><div class="desk"></div>' +
      '<img class="recap-bird" src="' + kit.assets.url('bird.png') + '" style="position:absolute;left:120px;top:150px;height:110px;width:auto">' +
      '<div class="words" style="left:120px;top:300px;width:1500px"><h2 class="line recap-line" style="font-size:96px">Four moves run the whole feed</h2></div>' +
      tile(0, 'down', 'Scroll down', 'Walk through a brand room') + tile(1, 'left', 'Swipe sideways', 'Jump to the next brand') + tile(2, 'up', 'Pull past the end', 'Steer, then enter the next room') + tile(3, 'genie', 'Tap the genie', 'Ask from any screen') +
      '<div class="words" style="left:120px;bottom:70px"><p class="recap-mock" style="font-size:24px;color:#6B6660">Concept mock · Dec 2026 · from the HodHod showroom wireframes</p></div></div>'));
    const q = (s) => kit.stage.querySelector(s);
    this.tiles = [0, 1, 2, 3].map((i) => q('.recap-t' + i));
    Object.assign(this, { bird: q('.recap-bird'), line: q('.recap-line'), mock: q('.recap-mock') });
  },
  render(t) {
    this.bird.style.opacity = eo(seg(t, -0.3, 0.3)).toFixed(3);
    this.bird.style.transform = 'translateY(' + (-6 * Math.sin(t * 1.6)).toFixed(1) + 'px) rotate(' + (2 * Math.sin(t * 1.1)).toFixed(2) + 'deg)';
    TextFx.fadeFromRight(this.line, t, -0.2);
    this.tiles.forEach((el, i) => {
      const k = seg(t, 0.5 + i * 0.25, 1.2 + i * 0.25);
      el.style.opacity = eo(k).toFixed(3);
      el.style.transform = 'translateY(' + lerp(50, 0, eob(k, 1.6)).toFixed(1) + 'px) scale(' + (1 + 0.006 * Math.sin(t * 2 + i)).toFixed(4) + ')';
    });
    this.mock.style.opacity = eo(seg(t, 1.8, 2.4)).toFixed(3);
  },
});
