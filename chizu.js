/* 文学ずかん：地名の小さい地図と、作品の地名の地図（index.html と yomu.html の両方から使う）
   Chizu.open({ title, who, rows, sel, all, go })
     rows：[{ k: 地名の鍵, e: 地名のデータ（kind・codes・prefs・iso・city・note・lat・lng）, nm: 本文での名前, ro: 出方の字（舞台など）, est: 推定か }]
     sel ：rows の番号（小さい地図）。all：true なら全部のピン。go(row)：本文の、その場所へ
   場所のデータは data2/pin.json.gz（tsukurikata/mkpin98.py）。海外の点は、だいたいの場所 */
(() => {
  'use strict';
  const CDN = 'https://cdn.jsdelivr.net/npm/', GEO = { jp: CDN + 'japan-map-selector@0.2.5/src/data/simplified/municipalities-medium.geojson', pref: CDN + 'japan-map-selector@0.2.5/src/data/simplified/prefectures-medium.geojson', w: CDN + 'world-atlas@2.0.2/countries-50m.json' };
  const BASE = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, '');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  /* 目じるしの町 */
  const REF = '東京,35.68,139.77|大阪,34.69,135.5|札幌,43.06,141.35|福岡,33.59,130.4|北京,39.9,116.4|上海,31.23,121.47|香港,22.28,114.16|広州,23.13,113.26|重慶,29.56,106.55|西安,34.27,108.95|成都,30.66,104.07|武漢,30.58,114.28|瀋陽（奉天）,41.8,123.43|ハルビン,45.76,126.63|大連,38.92,121.63|南京,32.06,118.8|昆明,25.04,102.72|ラサ,29.65,91.1|ウルムチ,43.82,87.6|台北,25.04,121.56|高雄,22.62,120.3|ソウル,37.57,126.98|平壌,39.03,125.75|釜山,35.18,129.08|ウランバートル,47.92,106.92|ハノイ,21.03,105.85|ホーチミン,10.78,106.7|バンコク,13.75,100.5|プノンペン,11.56,104.92|ヤンゴン,16.8,96.15|マニラ,14.6,120.98|シンガポール,1.29,103.85|ジャカルタ,-6.2,106.82|クアラルンプール,3.14,101.69|デリー,28.61,77.21|ムンバイ,18.96,72.82|コルカタ,22.57,88.36|チェンナイ,13.08,80.27|コロンボ,6.93,79.86|カトマンズ,27.71,85.32|カブール,34.53,69.17|テヘラン,35.69,51.39|バグダッド,33.32,44.37|エルサレム,31.78,35.23|ダマスカス,33.51,36.29|メッカ,21.42,39.83|イスタンブール,41.01,28.97|アンカラ,39.93,32.86|カイロ,30.04,31.24|アレクサンドリア,31.2,29.92|アスワン,24.09,32.9|ナイロビ,-1.29,36.82|ケープタウン,-33.92,18.42|ヨハネスブルグ,-26.2,28.05|アルジェ,36.75,3.06|アテネ,37.98,23.73|ローマ,41.9,12.5|ミラノ,45.46,9.19|ナポリ,40.85,14.27|ヴェネツィア,45.44,12.34|フィレンツェ,43.77,11.26|パレルモ,38.12,13.36|パリ,48.86,2.35|マルセイユ,43.3,5.37|リヨン,45.76,4.84|ボルドー,44.84,-0.58|ロンドン,51.51,-0.13|マンチェスター,53.48,-2.24|エディンバラ,55.95,-3.19|ダブリン,53.35,-6.26|ベルリン,52.52,13.4|ミュンヘン,48.14,11.58|ハンブルク,53.55,9.99|ケルン,50.94,6.96|フランクフルト,50.11,8.68|ウィーン,48.21,16.37|プラハ,50.09,14.42|ブダペスト,47.5,19.04|ワルシャワ,52.23,21.01|チューリッヒ,47.37,8.54|ジュネーブ,46.2,6.14|ブリュッセル,50.85,4.35|アムステルダム,52.37,4.9|コペンハーゲン,55.68,12.57|オスロ,59.91,10.75|ストックホルム,59.33,18.07|ヘルシンキ,60.17,24.94|マドリード,40.42,-3.7|バルセロナ,41.39,2.17|リスボン,38.72,-9.14|モスクワ,55.75,37.62|サンクトペテルブルク,59.94,30.31|キーウ,50.45,30.52|イルクーツク,52.29,104.3|ウラジオストク,43.12,131.89|ノボシビルスク,55.03,82.92|ニューヨーク,40.71,-74.01|ワシントン,38.9,-77.04|ボストン,42.36,-71.06|シカゴ,41.88,-87.63|セントルイス,38.63,-90.2|ニューオーリンズ,29.95,-90.07|デンバー,39.74,-104.99|シアトル,47.61,-122.33|サンフランシスコ,37.77,-122.42|ロサンゼルス,34.05,-118.24|アンカレッジ,61.22,-149.9|ホノルル,21.31,-157.86|バンクーバー,49.28,-123.12|モントリオール,45.5,-73.57|メキシコ市,19.43,-99.13|ハバナ,23.13,-82.38|リマ,-12.05,-77.04|ブエノスアイレス,-34.6,-58.38|サンパウロ,-23.55,-46.63|リオデジャネイロ,-22.91,-43.2|シドニー,-33.87,151.21|ブリスベン,-27.47,153.03|パース,-31.95,115.86|オークランド,-36.85,174.76|アピア,-13.83,-171.77|サイパン,15.18,145.75|コロール,7.34,134.48|グアム,13.45,144.75|ラバウル,-4.2,152.17'.split('|').map(x => { const a = x.split(','); return [a[0], +a[1], +a[2]]; });
  const css = `
.cz{position:fixed;inset:0;z-index:2147483000;background:#0006;font-family:"Hiragino Sans","Noto Sans JP",system-ui,sans-serif;--k:#fff;--i:#20242c;--s:#667085;--l:#d5dae3;--a:#264a8c;--m:#b8392b;--n:#c98a4b;--e:#14868a;color:var(--i);animation:czf .18s}
.cz.dk{--k:#22252b;--i:#e9e7e1;--s:#a5a9b3;--l:#474c57;--a:#9dbcf5;--m:#ef7a66;--n:#d9a467}
@keyframes czf{from{opacity:0}}@keyframes czu{from{transform:translateY(40px)}}
.cz *{box-sizing:border-box}.czb{position:absolute;display:flex;flex-direction:column;background:var(--k);overflow:hidden;box-shadow:0 6px 34px #0007;animation:czu .2s}
.cz.one .czb{width:min(560px,calc(100vw - 32px));height:min(560px,calc(100dvh - 40px));left:50%;top:50%;translate:-50% -50%;border-radius:14px}
.cz.one.yk .czb{left:auto;right:24px;translate:0 -50%;width:min(560px,calc(100vw - 448px))}
.cz.all .czb{inset:0}
.czh{display:flex;align-items:center;gap:10px;padding:10px 14px;touch-action:none}.czh div{flex:1;min-width:0}.czh b{font-size:19px;overflow-wrap:anywhere}.czh small{display:block;font-size:13px;color:var(--s);margin-top:1px;line-height:1.45}
.cz button,.cz .czg{font:inherit;color:var(--i);background:none;border:1px solid var(--l);border-radius:10px;cursor:pointer}.cz .czx{width:44px;height:44px;border-radius:50%;font-size:17px;flex:none}
.czm{flex:1;min-height:0;position:relative}.czm>.leaflet-container{position:absolute;inset:0;background:#dbe5f2;font:inherit}.dk .czm>.leaflet-container{background:#1a2230}
.czf{display:flex;gap:8px;padding:10px 14px calc(12px + env(safe-area-inset-bottom))}.czf button,.czf .czg{flex:1;min-height:44px;font-size:14px;display:grid;place-items:center;text-decoration:none;text-align:center}
.cz .leaflet-control-attribution{font-size:10px;line-height:1.35}
.czl{white-space:nowrap;pointer-events:none;line-height:1;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff,0 0 2px #fff}.dk .czl{text-shadow:0 0 3px #14181f,0 0 3px #14181f,0 0 3px #14181f}
.czl.c{font-size:12.5px;color:#5b6b8c;font-weight:600;translate:-50% -50%}.dk .czl.c{color:#93a4c6}.czl.r{font-size:11px;color:#59616e;display:flex;align-items:center;gap:3px;translate:-3px -50%}.dk .czl.r{color:#a4abb7}.czl.r::before{content:"";width:5px;height:5px;border-radius:50%;background:currentColor}
.czl.p{font-size:13.5px;font-weight:700;color:#8f2a1e;translate:0 -50%}.dk .czl.p{color:#ffb2a4}.one .czl.p{font-size:16px}
.czp{width:100%;height:100%;border-radius:50%;background:var(--m);border:2px solid #fff;box-shadow:0 1px 5px #0008;color:#fff;font:700 12px/1 system-ui,sans-serif;display:grid;place-items:center}.czp.k{background:var(--n)}.czp.on{outline:3px solid var(--a);outline-offset:1px}
.czc{position:absolute;z-index:1000;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));max-height:44%;overflow:auto;background:var(--k);border-radius:12px;box-shadow:0 3px 18px #0006;padding:10px 12px;overscroll-behavior:contain}.czc h4{margin:0 40px 4px 0;font-size:15px}.czc .czx{position:sticky;float:right;top:0;width:38px;height:38px;background:var(--k)}
.czc .czr{display:flex;align-items:center;gap:8px;border-top:1px solid var(--l);padding:6px 0}.czc .czr>span{flex:1;min-width:0}.czc .czr button{min-height:40px;padding:2px 10px;font-size:13px;flex:none}.czt{font-style:normal;font-size:11.5px;border-radius:4px;padding:1px 6px;background:var(--m);color:#fff;margin-left:6px;white-space:nowrap}.czt.k{background:var(--n)}.czc small{display:block;color:var(--s);font-size:12px}
.czo{position:absolute;z-index:900;left:10px;top:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}.czo button,.czo span{background:var(--k);border:1px solid var(--l);border-radius:18px;font-size:12.5px;padding:6px 11px;box-shadow:0 1px 5px #0003}.czo button{min-height:36px}.czo button.on{background:var(--a);color:var(--k);border-color:var(--a)}.czo span i{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--m);margin:0 4px 0 0}.czo span i+i,.czo span i.k{background:var(--n);margin-left:8px}
.czz .czl{opacity:0}.czp.n{background:var(--e);border-width:1.5px;font-size:11.5px}.czl.p.n{font-size:12.5px;color:#0b6064}.dk .czl.p.n{color:#8fe0dc}.cz .czt.n{background:var(--e)}.czo span i.n{background:var(--e);margin-left:8px}
.cztile{mix-blend-mode:multiply}
.czw{position:absolute;z-index:1100;inset:0;display:grid;place-content:center;gap:10px;justify-items:center;background:var(--k);font-size:14px;color:var(--s)}.czw::before{content:"";width:30px;height:30px;border-radius:50%;border:3px solid var(--l);border-top-color:var(--a);animation:czs .8s linear infinite}.czw.ng::before{display:none}@keyframes czs{to{rotate:360deg}}
@media(min-width:760px){.czc{left:auto;width:360px;top:10px;bottom:auto;max-height:calc(100% - 20px)}}
@media(max-width:759px){.cz.one .czb,.cz.one.yk .czb{left:0;right:0;top:auto;bottom:0;translate:none;width:auto;height:min(62dvh,540px);border-radius:16px 16px 0 0}.cz.one .czh{padding-top:16px;position:relative}.cz.one .czh::before{content:"";position:absolute;top:6px;left:50%;translate:-50%;width:40px;height:5px;border-radius:3px;background:var(--l)}}
@media(prefers-reduced-motion:reduce){.cz,.czb{animation:none}}`;
  const once = f => { let p; return () => p || (p = f().catch(e => { p = null; throw e; })); };
  const tag = (n, a) => new Promise((ok, ng) => { const e = document.createElement(n); Object.assign(e, a); e.onload = ok; e.onerror = () => { e.remove(); ng(new Error('読めませんでした')); }; document.head.append(e); });
  const json = async u => { const r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
  const leaf = once(async () => { if (!window.L) await Promise.all([tag('link', { rel: 'stylesheet', href: CDN + 'leaflet@1.9.4/dist/leaflet.css' }), tag('script', { src: CDN + 'leaflet@1.9.4/dist/leaflet.js' })]); });
  const pins = once(async () => { const r = await fetch(BASE + 'data2/pin.json.gz'); if (!r.ok) throw new Error('HTTP ' + r.status); const b = await r.arrayBuffer(), u = new Uint8Array(b); return JSON.parse(u[0] === 0x1f && u[1] === 0x8b ? await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text() : new TextDecoder().decode(b)); });
  /* 日付変更線をまたぐ国は、つなげる */
  const wrap = r => { let o = 0; for (let i = 1; i < r.length; i++) { const d = r[i][0] + o - r[i - 1][0]; if (d > 180) o -= 360; else if (d < -180) o += 360; r[i] = [r[i][0] + o, r[i][1]]; } return r; };
  const area = r => { let a = 0, x = 0, y = 0; for (let i = 0; i < r.length - 1; i++) { const q = r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]; a += q; x += (r[i][0] + r[i + 1][0]) * q; y += (r[i][1] + r[i + 1][1]) * q; } return [Math.abs(a / 2), y / (3 * a || 1), x / (3 * a || 1)]; };
  const box = ps => { let a = [90, 180], b = [-90, -180]; ps.forEach(r => r.forEach(([x, y]) => { a = [Math.min(a[0], y), Math.min(a[1], x)]; b = [Math.max(b[0], y), Math.max(b[1], x)]; })); return [a, b]; };
  const shape = (id, polys) => { const l = polys.map(p => ({ p, a: area(p[0]) })).sort((x, y) => y.a[0] - x.a[0]), m = l[0].a; return { id, polys, c: [m[1], m[2]], main: box([l[0].p[0]]), b: box(l.filter(q => q.a[0] > m[0] * .12).map(q => q.p[0])) }; };
  const worlds = once(async () => { const t = await json(GEO.w), { scale: s, translate: d } = t.transform, arcs = t.arcs.map(a => { let x = 0, y = 0; return a.map(p => [(x += p[0]) * s[0] + d[0], (y += p[1]) * s[1] + d[1]]); });
    const ring = r => wrap(r.flatMap((i, n) => { const a = i < 0 ? arcs[~i].slice().reverse() : arcs[i]; return n ? a.slice(1) : a; })), m = new Map();
    t.objects.countries.geometries.forEach(g => { if (!g.arcs) return; const p = (g.type === 'Polygon' ? [g.arcs] : g.arcs).map(q => q.map(ring)); const o = m.get(g.id); if (g.id && o) o.push(...p); else m.set(g.id || 'x' + m.size, p); });
    return [...m].map(([id, p]) => shape(id, p)); });
  const geos = (u, id) => once(async () => { const m = new Map(); (await json(u)).features.forEach(f => { const g = f.geometry, k = id(f.properties); if (!g || !k) return; const p = g.type === 'Polygon' ? [g.coordinates] : g.coordinates; m.has(k) ? m.get(k).push(...p) : m.set(k, p.slice()); }); return [...m].map(([k, p]) => shape(k, p)); });
  const prefs = geos(GEO.pref, p => Object.values(p).find(v => /^.{2,3}[都道府県]$/.test(v))), munis = geos(GEO.jp, p => p.N03_007);

  const mean = a => [a.reduce((s, x) => s + x[0], 0) / a.length, a.reduce((s, x) => s + x[1], 0) / a.length];
  /* 地名 → 場所。at がなければ、国だけわかる。z：1＝点、2＝このあたり */
  function where(r, P) {
    const e = r.e || {}, o = { at: null, z: 2, now: '', codes: [], prefs: e.prefs || [], iso: e.iso || [], jp: e.kind !== 'world' };
    if (e.kind === 'jp') {
      const cs = (e.codes || []).filter(c => P.c[c]), one = new Set(cs.map(c => c.slice(0, 2) + (P.c[c][3] || c))), nm = [...new Set(cs.map(c => cs.length > 3 && P.c[c][3] || P.c[c][0]))];
      o.codes = cs; o.now = [...new Set(o.prefs)].map(p => (P.p[p] || [''])[0]).join('・') + ' ' + nm.slice(0, 4).join('・') + (nm.length > 4 ? ' ほか' : '');
      if (e.lat) { o.at = [e.lat, e.lng]; o.z = 1; } else if (cs.length) { o.at = mean(cs.map(c => P.c[c].slice(1, 3))); o.z = one.size === 1 ? 1 : 2; }
    } else if (e.kind === 'pref') { const l = o.prefs.map(p => P.p[p]).filter(Boolean); o.now = l.map(p => p[0]).join('・'); if (e.lat) { o.at = [e.lat, e.lng]; o.z = 1; } else if (l.length) o.at = mean(l.map(p => p.slice(1))); }
    else {
      const w = P.w[r.k], cn = o.iso.map(i => P.j[i] || '').filter(Boolean).join('・');
      if (e.city) { o.at = [e.city.lat, e.city.lng]; o.z = 1; } else if (w) { o.at = w.slice(0, 2); o.z = w[2]; }
      const n = String(e.note || '').replace(/^中国(?=.)/, '中国 ').replace(/\s+/g, ' '); o.now = n ? (cn && !n.includes(cn) && !/[（今]/.test(n) ? cn + ' ' : '') + n : (cn || e.label || '') + (e.city && e.city.name !== r.nm ? ' ' + e.city.name : '');
    }
    return o;
  }
  /* ホイールとトラックパッドと「＋－」：止めずに、なめらかに大きくする（index.html の mapUgoki と同じ考え。こちらは速め） */
  function hoiru(map) {
    const box = map.getContainer(), lim = z => Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), z)), hf = () => map.getSize().divideBy(2);
    const mv = w => map._move(map.unproject(map.project(w.g, w.z).subtract(w.p.subtract(hf())), w.z), w.z, { pinch: true, round: false });
    let W = null; const end = () => { if (W) { W = null; box.classList.remove('czz'); map._moveEnd(true); } };
    const step = () => { if (!W || !map._loaded || !box.isConnected) return; W.z += (W.to - W.z) * .34; const e = Math.abs(W.to - W.z) < .004; if (e) W.z = W.to; mv(W); if (e && Date.now() - W.t > 90) return end(); requestAnimationFrame(step); };
    const zoom = (d, p) => { if (W && W.p.distanceTo(p) > 6) { W.p = p; W.g = map.containerPointToLatLng(p); } if (!W) { if (map._animatingZoom) return; const z = map.getZoom(); if (lim(z + d) === z) return; map._stop(); map._moveStart(true, false); box.classList.add('czz'); W = { z, to: z, p, g: map.containerPointToLatLng(p), t: 0 }; requestAnimationFrame(step); } W.to = lim(W.to + d); W.t = Date.now(); };
    box.addEventListener('wheel', e => { if (e.target.closest('.leaflet-control')) return; e.preventDefault(); const d = -(e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 300 : e.deltaY) * (e.ctrlKey ? .03 : .011); if (d) zoom(Math.max(-1.4, Math.min(1.4, d)), map.mouseEventToContainerPoint(e)); }, { passive: false });
    box.addEventListener('mousedown', e => { if (!e.target.closest('.leaflet-control')) end(); }, true); box.addEventListener('touchstart', e => { if (!e.target.closest('.leaflet-control')) end(); }, { capture: true, passive: true });
    [['in', 1.5], ['out', -1.5]].forEach(([k, d]) => box.querySelector('.leaflet-control-zoom-' + k).addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation(); zoom(d, hf()); }, true));
  }
  const strong = ro => ro === '舞台' || ro === '出来事' || !ro, nameO = ro => !strong(ro) && ro !== '回想' && ro !== '題材' && !/推定$/.test(ro);
  let cur = null;
  function close() { if (!cur) return; const c = cur; cur = null; document.removeEventListener('keydown', c.key, true); if (c.map) c.map.remove(); c.el.remove(); if (c.back && c.back.isConnected) c.back.focus({ preventScroll: true }); }

  async function open(o) {
    const back = cur ? cur.back : document.activeElement; close();
    if (!document.getElementById('czcss')) { const s = document.createElement('style'); s.id = 'czcss'; s.textContent = css; document.head.append(s); }
    const el = document.createElement('div'), row = o.all ? null : o.rows[o.sel], bg = (getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [255, 255, 255]).map(Number), dk = bg[0] + bg[1] + bg[2] < 330;
    el.className = `cz ${o.all ? 'all' : 'one'}${o.left ? ' yk' : ''}${dk ? ' dk' : ''}`; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', o.all ? 'この作品の地名の地図' : '地名の地図');
    const nm = row && row.nm;
    el.innerHTML = `<div class="czb"><div class="czh"><div><b>${esc(o.all ? o.title : nm)}</b><small>${o.all ? esc(o.who || '') : ''}</small></div><button class="czx" data-x aria-label="地図を閉じる">✕</button></div><div class="czm"><div></div><div class="czw" role="status">地図をひらいています…</div></div>${o.all ? '' : '<div class="czf"></div>'}</div>`;
    const me = cur = { el, back, map: null, key: e => { if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); const c = el.querySelector('.czc'); c ? c.querySelector('[data-c]').click() : close(); } else if (e.key === 'Tab') { const f = [...el.querySelectorAll('button,a[href],.leaflet-marker-icon[tabindex]')].filter(b => b.offsetParent), i = f.indexOf(document.activeElement); if (!f.length) return; e.preventDefault(); e.stopImmediatePropagation(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } else e.stopPropagation(); } };
    document.addEventListener('keydown', me.key, true); (document.fullscreenElement || document.body).append(el);
    /* touchmove は止めない。止めると、Leaflet が document で受けられず、指で動かす・ひろげるが効かなくなる */ ['click', 'dblclick', 'pointerdown', 'touchstart', 'wheel'].forEach(t => el.addEventListener(t, e => e.stopPropagation(), { passive: true }));
    el.addEventListener('click', e => { if (e.target === el || e.target.closest('[data-x]')) close(); const g = e.target.closest('[data-go]'); if (g) { const r = o.rows[+g.dataset.go]; close(); o.go(r); } });
    /* すまほ：上の帯を下へ払うと閉じる */
    if (!o.all) { const h = el.querySelector('.czh'), b = el.querySelector('.czb'); let y = null; h.addEventListener('pointerdown', e => { if (innerWidth < 760 && !e.target.closest('button')) { y = e.clientY; h.setPointerCapture(e.pointerId); } }); h.addEventListener('pointermove', e => { if (y !== null) b.style.transform = `translateY(${Math.max(0, e.clientY - y)}px)`; }); const up = e => { if (y === null) return; const d = e.clientY - y; y = null; b.style.transform = ''; if (e.type === 'pointerup' && d > 70) close(); }; h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up); }
    el.querySelector('.czx').focus({ preventScroll: true });
    try {
      const [P, , W, J] = await Promise.all([pins(), leaf(), worlds(), prefs()]); if (cur !== me) return;
      const at = o.rows.map(r => where(r, P)); el.querySelector('.czw').remove();
      const map = me.map = L.map(el.querySelector('.czm>div'), { zoomControl: false, attributionControl: true, zoomSnap: 0, zoomDelta: 1.5, scrollWheelZoom: false, minZoom: 1, maxZoom: 13, worldCopyJump: false, renderer: L.canvas({ padding: .4 }), tap: false });
      L.control.zoom({ position: 'bottomright', zoomInTitle: '大きく', zoomOutTitle: '小さく' }).addTo(map); map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>').addAttribution('国境：Natural Earth｜行政区域：国土数値情報（加工）'); map.setView([36, 138], 4, { animate: false }); hoiru(map);
      const C = dk ? { land: '#2b303a', line: '#566070', hit: '#3d4f74', pl: '#48505e' } : { land: '#f6f5f1', line: '#9aa7bd', hit: '#cbd9f3', pl: '#b9c1cf' }, ll = p => p.map(r => r.map(([x, y]) => [y, x]));
      const hi = new Set(row ? at[o.sel].iso : []), draw = (s, st) => L.polygon(s.polys.map(ll), { interactive: false, ...st }).addTo(map);
      /* 日本は、下の都道府県の形だけで描く（世界地図用の日本は大ざっぱで、かさねると海岸線が二重に見える） */
      const hoppo = p => p[0].every(([x, y]) => x > 145.2 && x < 149 && y > 43.2 && y < 45.7); /* 北方四島も、都道府県の形のほうで描く */
      W.forEach(s => s.id !== '392' && draw(s.id === '643' ? { ...s, polys: s.polys.filter(p => !hoppo(p)) } : s, { color: C.line, weight: .8, fillColor: hi.has(s.id) ? C.hit : C.land, fillOpacity: 1 }));
      const hp = new Set(row && at[o.sel].jp ? at[o.sel].prefs.map(p => (P.p[p] || [])[0]) : []);
      J.forEach(s => draw(s, { color: C.pl, weight: 1, fillColor: hp.has(s.id) || hi.has('392') ? C.hit : C.land, fillOpacity: 1 }));
      /* 日本は、大きくすると地理院の地図 */
      if (!dk) { const t = L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', { minZoom: 9, maxZoom: 13, maxNativeZoom: 18, className: 'cztile', pane: 'overlayPane', zIndex: 500, bounds: [[20, 122], [46, 154]], attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">地理院タイル</a>' }); const f = () => map.getZoom() >= 9 && at.some(a => a.jp) ? t.addTo(map) : t.remove(); map.on('zoomend', f); }
      const lab = L.layerGroup().addTo(map), icon = (h, w, c) => L.divIcon({ className: '', html: h, iconSize: [w, w], iconAnchor: [w / 2, w / 2] });
      const len = (s, f) => [...s].reduce((n, c) => n + (c.charCodeAt(0) < 256 ? .58 : 1), 0) * f;
      let G = [];
      /* 名札：重なるものは出さない。大事な順に、ピン → 国や県 → 目じるしの町 */
      const names = () => { lab.clearLayers(); const S = map.getSize(), R = [], hit = (x, y, w, h) => x < 2 || y < 2 || x + w > S.x - 2 || y + h > S.y - 2 || R.some(q => x < q[0] + q[2] && q[0] < x + w && y < q[1] + q[3] && q[1] < y + h), px = c => map.latLngToContainerPoint(c);
        const put = (c, t, cl, f, x, y, w) => { R.push([x, y, w, f + 4]); L.marker(c, { interactive: false, keyboard: false, icon: L.divIcon({ className: '', html: `<div class="czl ${cl}">${esc(t)}</div>`, iconSize: [0, 0], iconAnchor: [0, 0] }) }).addTo(lab); };
        G.forEach(g => { const p = px(g.at), d = g.d / 2; R.push([p.x - d, p.y - d, g.d, g.d]); });
        if (row && G[0] && G[0].nd) { /* 丸のない土地：色をぬった形の上に名前。形がなければ、その場所に名前だけ */
          const g = G[0], w = len(g.t, 16) + 4, c = px(g.at); let x = c.x - w / 2, y = c.y - 10;
          if (g.bx) { const a = px([g.bx[1][0], g.bx[0][1]]), b = px([g.bx[0][0], g.bx[1][1]]); x = (a.x + b.x) / 2 - w / 2; y = a.y - 24; if (y < 4 && b.y + 26 < S.y) y = b.y + 4; else if (y < 4) y = c.y - 10; R.push([a.x, a.y, b.x - a.x, b.y - a.y]); }
          x = Math.max(4, Math.min(S.x - w - 4, x)); put(map.containerPointToLatLng([x, y + 10]), g.t, 'p', 16, x, y, w); }
        else G.forEach(g => { const p = px(g.at), f = row ? 16 : 13.5, w = len(g.t, f) + 4, y = p.y - f / 2 - 2, r = p.x + g.d / 2 + 5, l = p.x - g.d / 2 - 5 - w, x = !hit(r, y, w, f + 4) ? r : !hit(l, y, w, f + 4) ? l : row ? (r + w < S.x ? r : l) : null; if (x === null) return; put(map.containerPointToLatLng([x, p.y]), g.t, g.s ? 'p n' : 'p', f, x, y, w); });
        const big = (s, t, z) => { const a = px(s.main[0]), b = px(s.main[1]), w = len(t, 12.5), p = px(s.c); if (Math.abs(b.x - a.x) > w * z && !hit(p.x - w / 2, p.y - 8, w, 16)) put(s.c, t, 'c', 12.5, p.x - w / 2, p.y - 8, w); };
        if (map.getZoom() >= 5.6) J.forEach(s => big(s, s.id, 1.1)); W.forEach(s => { if (P.j[s.id] && !(s.id === '392' && map.getZoom() >= 5.6)) big(s, P.j[s.id], 1.15); });
        REF.forEach(([t, a, b]) => { const p = px([a, b]), w = len(t, 11) + 10; if (!hit(p.x - 4, p.y - 7, w, 14) && !G.some(g => Math.hypot(px(g.at).x - p.x, px(g.at).y - p.y) < 16)) put([a, b], t, 'r', 11, p.x - 4, p.y - 7, w); }); };
      map.on('moveend', names);
      const fit = (b, z, p) => { map.invalidateSize({ animate: false }); map.fitBounds(b, { padding: [p || 26, p || 26], maxZoom: z, animate: false }); };
      if (row) {
        const a = at[o.sel], q = encodeURIComponent((a.jp ? '' : a.now + ' ') + (a.jp ? a.now + ' ' : '') + nm);
        el.querySelector('.czh small').textContent = (a.jp && a.now ? '今の' : '') + (a.now || '場所がわかりません') + (row.no ? `（${row.ro}）` : row.est ? '（推定）' : '') + (!a.at ? '。くわしい場所はわかりません' : a.z === 2 ? '（だいたい、このあたり）' : '');
        el.querySelector('.czf').innerHTML = `${row.no ? '' : `<button data-go="${o.sel}">📖 出てくる所へ</button>`}<a class="czg" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">Googleマップ</a>`;
        let b = null; const add = x => { b = b ? b.extend(x) : L.latLngBounds(x); };
        if (a.jp) J.filter(s => hp.has(s.id)).forEach(s => add(s.main)); else W.filter(s => hi.has(s.id)).forEach(s => add(s.main));
        if (a.at) { const dot = a.z === 1 && (!a.jp || !!(row.e || {}).lat); /* 丸は、本当の場所がわかるときだけ */ G = [{ at: a.at, d: dot ? 20 : 0, t: nm, nd: !dot }]; if (dot) L.marker(a.at, { interactive: false, keyboard: false, icon: icon('<div class="czp"></div>', 20) }).addTo(map); add([a.at, a.at]); }
        b ? fit(b, a.jp ? 8.6 : 6.4) : fit([[-50, -150], [70, 170]], 2); names();
        /* 市区町村の形は、あとから */
        if (a.codes.length && a.codes.length <= 30) munis().then(M => { if (cur !== me) return; const k = new Set(a.codes); const T = M.filter(s => k.has(s.id)); if (G[0] && G[0].nd && T.length) { G[0].bx = T.map(s => s.main).reduce((p, q) => [[Math.min(p[0][0], q[0][0]), Math.min(p[0][1], q[0][1])], [Math.max(p[1][0], q[1][0]), Math.max(p[1][1], q[1][1])]]); names(); } T.forEach(s => draw(s, { color: dk ? '#ef7a66' : '#b8392b', weight: 1.4, fillColor: dk ? '#ef7a66' : '#d9705f', fillOpacity: .38 })); }).catch(() => {});
      } else {
        const st = i => strong(o.rows[i].ro), na = i => nameO(o.rows[i].ro), nT = o.rows.filter(r => nameO(r.ro)).length; let B = [], none = [], names1 = true;
        const rk = i => st(i) ? 2 : na(i) ? 0 : 1, fin = g => { g.l.sort((x, y) => rk(y) - rk(x) || (o.rows[y].n || 0) - (o.rows[x].n || 0)); const n = g.l.length; g.s = !g.l.some(i => !na(i)); g.d = g.s ? n > 1 ? Math.min(32, 18 + n) : 14 : n > 1 ? Math.min(36, 20 + n) : 18; g.w = g.l.reduce((s, i) => s + [.01, 1, 3][rk(i)], 0); g.k = !g.s && !g.l.some(st); g.t = o.rows[g.l[0]].nm.split('・')[0] + (o.rows[g.l[0]].no ? `（${o.rows[g.l[0]].ro}）` : '') + (n > 1 ? ' ほか' : ''); return g; };
        /* 名前が出ただけの土地は、ボタンで出し入れする */
        const make = () => { const m = new Map(); none = []; o.rows.forEach((r, i) => { if (!names1 && na(i)) return; const a = at[i]; if (!a.at) { none.push(i); return; } const k = a.at.map(v => v.toFixed(2)).join() + a.z; (m.get(k) || m.set(k, { at: a.at, z: a.z, jp: a.jp, l: [] }).get(k)).l.push(i); }); B = [...m.values()].map(fin).sort((a, b) => b.w - a.w); };
        make();
        const sm = el.querySelector('.czm'), card = (h, l, g) => { const c0 = sm.querySelector('.czc'); if (c0) c0.remove(); G.forEach(x => x.e && x.e.classList.toggle('on', x === g)); const c = document.createElement('div'); c.className = 'czc'; c.innerHTML = `<button class="czx" data-c aria-label="この枠を閉じる">✕</button><h4>${esc(h)}</h4>${l.map(i => { const r = o.rows[i]; return `<div class="czr"><span><b>${esc(r.nm)}</b>${r.ro ? `<i class="czt${[' n', ' k', ''][rk(i)]}">${esc(r.ro)}${r.est ? '・推定' : ''}</i>` : ''}<small>${esc(at[i].now)}${r.no ? '。本文に名前は出てきません' : ''}</small></span>${r.no ? '' : `<button data-go="${i}">📖 本文</button>`}</div>`; }).join('')}`; c.querySelector('[data-c]').onclick = () => { c.remove(); G.forEach(x => x.e && x.e.classList.remove('on')); }; sm.append(c); };
        /* 近すぎて押せない点は、ひとつにまとめる。押すと、分かれるまで大きくする */
        const pl = L.layerGroup().addTo(map), build = () => { pl.clearLayers(); const C2 = []; B.forEach(g => { const p = map.latLngToContainerPoint(g.at), c = C2.find(c => Math.hypot(c.p.x - p.x, c.p.y - p.y) < (c.d + g.d) * .42); if (c) { c.b.push(g); c.l.push(...g.l); } else C2.push({ ...g, l: g.l.slice(), b: [g], p }); });
          G = C2.map(c => c.b.length > 1 ? fin(Object.assign(c, { z: Math.min(...c.b.map(x => x.z)) })) : c);
          G.slice().reverse().forEach(g => { const n = g.l.length, k = L.marker(g.at, { keyboard: true, title: g.t, alt: g.t, icon: icon(`<div class="czp${g.s ? ' n' : g.k ? ' k' : ''}">${n > 1 ? n : ''}</div>`, g.d) }).addTo(pl); g.e = k.getElement().firstChild;
            k.on('click', () => { if (g.b.length > 1 && map.getZoom() < 12.4) { const c = sm.querySelector('.czc'); if (c) c.remove(); const b = L.latLngBounds(g.b.map(x => x.at)), z = Math.min(12.5, Math.max(map.getBoundsZoom(b, false, L.point(110, 110)), map.getZoom() + 1.5)); map.setView(b.getCenter(), z); return; }
              const a = at[g.l[0]]; card(g.b.length > 1 ? 'このあたり' : (a.jp ? '今の' : '') + a.now + (g.z === 2 ? '（このあたり）' : ''), g.l, g); }); }); };
        map.on('zoomend', build);
        let jp, wd; const split = () => { jp = B.filter(g => g.jp); wd = B.filter(g => !g.jp); }; split(); const top = document.createElement('div'); top.className = 'czo'; const go = w => { const l = w ? wd : jp; fit(L.latLngBounds(l.map(g => g.at)).pad(.06), w ? 6 : 8.5, 54); top.querySelectorAll('[data-w]').forEach(b => b.classList.toggle('on', b.dataset.w === String(+w))); };
        const bar = () => { const w = top.querySelector('[data-w].on'), on = w && w.dataset.w; top.innerHTML = (jp.length && wd.length ? `<button data-w="0"${on === '0' ? ' class="on"' : ''}>日本 ${jp.length}</button><button data-w="1"${on === '1' ? ' class="on"' : ''}>海外 ${wd.length}</button>` : '') + `<span><i></i>舞台・出来事<i class="k"></i>回想・題材${o.rows.some(r => r.no) ? '・推定' : ''}${names1 && nT ? '<i class="n"></i>名前だけ' : ''}</span>` + (nT && nT < o.rows.length ? `<button data-na class="${names1 ? 'on' : ''}" aria-pressed="${names1}">${names1 ? '✓ ' : '＋ '}名前だけの土地も出す ${nT}</button>` : '') + (none.length ? `<button data-none>点のない土地 ${none.length}</button>` : '');
          el.querySelector('.czh small').textContent = `${o.who ? o.who + '　' : ''}${names1 ? o.rows.length : o.rows.length - nT} の地名・${B.length} か所。点は、市区町村のまん中か、だいたいの場所`; }; bar(); sm.append(top);
        top.onclick = e => { const b = e.target.closest('[data-w]'); if (b) go(b.dataset.w === '1'); if (e.target.closest('[data-na]')) { names1 = !names1; const c = sm.querySelector('.czc'); if (c) c.remove(); make(); split(); bar(); build(); names(); const n = top.querySelector('[data-na]'); if (n) n.focus({ preventScroll: true }); } if (e.target.closest('[data-none]')) card('国や地方だけで、点を打てない土地', none, null); };
        if (B.length) { const mn = l => l.filter(g => !g.s).length; go(mn(wd) !== mn(jp) ? mn(wd) > mn(jp) : wd.length > jp.length); } else { fit([[-50, -150], [70, 170]], 2); if (none.length) card('点を打てる土地がありません', none, null); } build(); names();
      }
    } catch (e) { console.warn(e); if (cur !== me) return; const w = el.querySelector('.czw'); if (w) { w.classList.add('ng'); w.textContent = '地図を読みこめませんでした。電波のよい所で、もう一度ためしてください。'; } }
  }
  window.Chizu = { open, close };
})();
