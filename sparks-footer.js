/* SPARKS / 全ページ共通フッター — このファイルだけで管理 */
(() => {
  'use strict';
  if (document.getElementById('spk-shared-footer-style')) return;
  const root = document.documentElement;
  const body = document.body;
  if (!body) return;
  const style = document.createElement('style');
  style.id = 'spk-shared-footer-style';
  style.textContent = `
/* ===== 共通フッター：デザイン・表示サイズ ===== */
html.spk-shared-footer body { padding-bottom: var(--spk-footer-reserve,0px) !important; }
#siteBottomDock.spk-shared-dock {
  box-sizing:border-box; position:static !important; inset:auto !important;
  width:100%; height:auto; min-height:0; margin:0; padding:0 0 env(safe-area-inset-bottom,0px);
  background:#111217; color:#d7d9df; border-top:1px solid #ffffff30;
  font:10px/1.4 monospace; letter-spacing:.06em; text-align:left;
  z-index:auto !important; overflow:visible; pointer-events:none;
}
html.spk-footer-fixed #siteBottomDock.spk-shared-dock {
  position:fixed !important; inset:auto 0 0 !important; z-index:21 !important;
}
#siteBottomDock .spk-rights-full {display:flex;align-items:center;gap:10px;padding:6px 3%;}
#siteBottomDock .spk-copyright {display:grid;place-items:center;width:27px;height:27px;flex:none;border:1px solid #ffffff55;color:var(--accent,#ff3800);font-size:18px;}
#siteBottomDock .spk-rights-title {flex:1;min-width:0;}
#siteBottomDock .spk-rights-title strong {display:block;font:italic 900 12px/1.25 Arial,sans-serif;color:#fff;letter-spacing:.03em;}
#siteBottomDock .spk-rights-title span {display:block;font-size:8px;color:#aeb2bc;}
#siteBottomDock .spk-rights-rules {border-left:3px solid var(--accent,#ff3800);padding-left:12px;min-width:0;}
#siteBottomDock .spk-rights-rules b {display:block;color:#fff;font-size:10px;}
#siteBottomDock .spk-rights-rules span {display:block;font:10px/1.4 sans-serif;color:#bfc3cd;}
#siteBottomDock .spk-rights-barcode {flex:none;width:72px;height:20px;opacity:.55;background:repeating-linear-gradient(90deg,#bfc3cd 0 1px,transparent 1px 3px,#bfc3cd 3px 5px,transparent 5px 8px);}
#siteBottomDock .spk-status-full {display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 3%;border-top:1px solid #ffffff20;font-size:9px;}
#siteBottomDock .spk-status {color:var(--accent,#ff3800);white-space:nowrap;font-weight:700;}
#siteBottomDock .spk-compact {display:none;align-items:center;justify-content:space-between;gap:8px 14px;padding:9px 3.5%;font-size:9px;}
#siteBottomDock .spk-compact > span {min-width:0;overflow-wrap:anywhere;}
#siteBottomDock .spk-compact .spk-status {overflow-wrap:normal;}
/* コンパクト版：大画面用の帯と排他的に切り替える */
@media (max-width:950px), (max-aspect-ratio:1/1) {
  #siteBottomDock .spk-rights-full,#siteBottomDock .spk-status-full {display:none;}
  #siteBottomDock .spk-compact {display:flex;}
}
@media (max-width:600px) {
  #siteBottomDock .spk-compact {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 8px;padding:6px 4%;font-size:8px;}
  #siteBottomDock .spk-compact .spk-compact-title {grid-column:1;grid-row:1;}
  #siteBottomDock .spk-compact .spk-compact-ja {grid-column:1;grid-row:2;font-size:8px;}
  #siteBottomDock .spk-compact .spk-status {grid-column:2;grid-row:1 / 3;align-self:center;font-size:8px;}
}
`;
  document.head.append(style);
  // 元の帯を再利用。indexの高さ計測用IDも維持する。
  const old = [...body.children].filter(n => n.matches('#siteBottomDock, .site-bottom-dock, .foot, footer, .spk-site-footer'));
  const dock = old.find(n => n.id === 'siteBottomDock') || document.createElement('div');
  if (!dock.isConnected) { if (old.length) old[0].before(dock); else body.append(dock); }
  for (const n of old) if (n !== dock) n.remove();
  dock.id = 'siteBottomDock';
  dock.className = 'spk-shared-dock';
  dock.setAttribute('role','contentinfo');
  dock.setAttribute('aria-label','著作権・サイト情報');
  dock.innerHTML = `<div class="spk-rights-full"><div class="spk-copyright" aria-hidden="true">©</div><div class="spk-rights-title"><strong>ARTWORK / RIGHTS RESERVED</strong><span>SPARKS — ORIGINAL ARTWORK ARCHIVE</span></div><div class="spk-rights-rules"><b>NO REUPLOAD / NO UNAUTHORIZED USE / NO AI TRAINING</b><span>掲載イラストの無断転載・無断利用・AI学習への使用を禁止します。</span></div><div class="spk-rights-barcode" aria-hidden="true"></div></div><div class="spk-status-full"><span>MURATAN’S SPARKS / ORIGINAL CHARACTER ARCHIVE</span><span class="spk-status">● STILL EXPLORING</span></div><div class="spk-compact"><span class="spk-compact-title">© SPARKS / ARTWORK RIGHTS RESERVED</span><span class="spk-compact-ja">無断転載・無断利用・AI学習への使用禁止</span><span class="spk-status">● STILL EXPLORING</span></div>`;
  root.classList.add('spk-shared-footer');
  // ===== 固定表示の条件：ここで調整 =====
  const narrow = matchMedia('(max-width:950px), (max-aspect-ratio:1/1)');
  const touch = matchMedia('(pointer:coarse)');
  const portrait = matchMedia('(orientation:portrait)');
  function sync() {
    const vv = window.visualViewport;
    const h = Math.min(window.innerHeight, vv?.height ?? window.innerHeight);
    const w = Math.max(1, window.innerWidth);
    const zoomed = vv && Math.abs(vv.scale - 1) >= .02;
    const handheld = touch.matches || narrow.matches;
    const fixed = !zoomed && (handheld ? h >= 680 && (!touch.matches || portrait.matches) && (!touch.matches || h/w >= 1.65) : h >= 480);
    root.classList.toggle('spk-footer-fixed', fixed);
    const height = Math.ceil(dock.getBoundingClientRect().height);
    root.style.setProperty('--spk-footer-reserve', fixed ? height+'px' : '0px');
    root.style.setProperty('--dock-height', fixed ? height+'px' : '0px');
  }
  sync();
  window.addEventListener('resize',sync);
  window.addEventListener('pageshow',sync);
  window.visualViewport?.addEventListener('resize',sync);
  for (const mq of [narrow,touch,portrait]) mq.addEventListener('change',sync);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(sync).observe(dock);
})();
