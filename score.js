kit.score(function (S, T) {
  // 96 bpm, so a bar is 2.5 s and the end card lands on bar 26
  S.tempo(96, { t0: 0 });
  S.program('pad', 'pad', { rev: 0.5 });
  S.program('ep', 'ep', { rev: 0.3, pan: -0.15 });
  S.program('bass', 'bass');
  S.program('mar', 'marimba', { pan: 0.2 });
  const pad = [['D3', 'F#3', 'A3', 'C#4'], ['B2', 'D3', 'F#3', 'A3'], ['G2', 'B2', 'D3', 'F#3'], ['A2', 'C#3', 'E3', 'G3']];
  const ep = [['F#4', 'A4', 'C#5'], ['D4', 'F#4', 'A4'], ['B3', 'D4', 'F#4'], ['C#4', 'E4', 'A4']];
  const mar = [['A4', 'D5', 'F#5'], ['F#4', 'B4', 'D5'], ['D5', 'G5', 'B4'], ['E5', 'A4', 'C#5']];
  const root = ['D2', 'B1', 'G1', 'A1'];
  for (let b = 0; b < 26; b++) {
    const i = b % 4;
    S.chord('pad', pad[i], { beat: b * 4, beats: 4, vel: b < 2 ? 26 : 38 });
    if (b >= 2 && b < 26) S.pattern('mar', b < 24 ? 'x.x.X..x' : 'x...x...', { from: b * 4, repeat: 1, pitch: mar[i], vel: b < 4 ? 40 : 52 });
    if (b >= 4 && b < 24) {
      S.note('bass', root[i], { beat: b * 4, beats: 1.5, vel: 62 });
      S.note('bass', root[i], { beat: b * 4 + 2.5, beats: 1, vel: 50 });
      S.chord('ep', ep[i], { beat: b * 4 + 1, beats: 0.5, vel: 38 });
      S.chord('ep', ep[i], { beat: b * 4 + 3, beats: 0.5, vel: 32 });
    }
  }
  S.drums({ kick: 'x...x...', snare: '..x...x.', shaker: 'oxoxoxox' }, { from: 16, repeat: 20 });
  // the end card: the hit, then the last chord rings
  S.fx('revswell', T.recap, { dur: 1.6, vel: 50 });
  S.chord('pad', ['D3', 'A3', 'D4', 'F#4'], { beat: 104, beats: 8, vel: 70 });
  S.chord('ep', ['D4', 'F#4', 'A4', 'D5'], { beat: 104, beats: 4, vel: 66 });
  S.note('bass', 'D2', { beat: 104, beats: 6, vel: 76 });
  S.drum('kick', { beat: 104, vel: 92 });
  S.drum('crash', { beat: 104, vel: 55 });
  S.fx('chime', T.recap + 0.4, { vel: 50 });
  // the gestures, on their frames
  S.fx('whoosh', 0, { dur: 0.6, vel: 30 });
  [0.7, 1.6, 2.5, 3.4, 4.3].forEach((d) => S.fx('pop', T.cover + d, { vel: 34 }));
  [1.7, 4.7].forEach((d) => S.fx('whoosh', T.walk + d, { dur: 0.45, vel: 34 }));
  [2.3, 5.3].forEach((d) => S.fx('tick', T.walk + d, { vel: 40 }));
  [1.05, 2.45, 3.9].forEach((d) => S.fx('click', T.act + d, { vel: 46 }));
  S.fx('pop', T.act + 1.15, { vel: 44 }); S.fx('pop', T.act + 2.55, { vel: 40 });
  S.fx('pop', T.swipe + 0.15, { vel: 30 }); S.fx('whoosh', T.swipe + 1.6, { dur: 0.6, vel: 44 }); S.fx('pop', T.swipe + 2.7, { vel: 30 });
  S.fx('click', T.end + 1.4, { vel: 46 }); S.fx('pop', T.end + 0.6, { vel: 30 });
  S.fx('revswell', T.end + 6.0, { dur: 2.8, vel: 30 }); S.fx('whoosh', T.end + 6.1, { dur: 0.6, vel: 46 });
  S.fx('click', T.genie + 1.15, { vel: 46 }); S.fx('sparkle', T.genie + 1.4, { vel: 40 });
  S.ticks(Array.from({ length: 39 }, (_, i) => T.genie + 2.3 + i / 18), { vel: 14 });
  S.fx('click', T.genie + 5.3, { vel: 46 });
  S.fx('click', T.all + 1.0, { vel: 46 }); S.fx('whoosh', T.all + 1.25, { dur: 0.5, vel: 34 });
  S.fx('click', T.gift + 1.7, { vel: 46 }); S.fx('ding', T.gift + 1.85, { vel: 36 });
  [0.7, 1.7, 2.7].forEach((d) => S.fx('pop', T.caught + d, { vel: 32 }));
  S.fx('click', T.caught + 4.3, { vel: 42 });
  S.master({ gain: -6, fadeOut: 1.5 });
});
