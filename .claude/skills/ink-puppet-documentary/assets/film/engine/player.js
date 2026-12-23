// A small player, only when a person opens index.html in a browser. The render and check tools (and a hub that shows the film in a frame) see just the picture.
// Space: play or pause · left/right: one frame (with shift: one second) · up/down: previous or next shot · the address remembers the time (#t=12.5)
(() => {
if (navigator.webdriver || window !== window.top) return;
const el = (t, css, txt = '') => { const e = document.createElement(t); e.style.cssText = css; e.textContent = txt; return e; };
const bar = el('div', 'position:fixed;left:0;right:0;bottom:0;padding:10px 16px;background:rgba(16,12,18,.78);color:#f3e7cd;font:14px system-ui,sans-serif;display:flex;gap:12px;align-items:center'), btn = el('button', 'font:inherit;padding:4px 14px', 'Play'), seek = el('input', 'flex:1'), info = el('span', 'min-width:330px;font-variant-numeric:tabular-nums', 'painting the sets...');
seek.type = 'range'; seek.min = 0; seek.step = 'any'; btn.disabled = true; bar.append(btn, seek, info); document.body.append(bar);
const snd = new Audio('audio/mix.wav'); let voiceOnly = false, t = +(/t=([\d.]+)/.exec(location.hash) || [0, 0])[1], playing = false, t0 = 0, w0 = 0, hide = 0;
snd.onerror = () => { if (!voiceOnly) { voiceOnly = true; snd.src = 'audio/voice.wav'; } };
const show = () => { t = Math.max(0, Math.min(FX.DUR - .001, t)); window.renderOut(t); seek.value = t; const s = [...window.VH_SCENES].reverse().find(q => q.t0 <= t + 1e-6); info.textContent = `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}  ${s ? s.name : ''}${FX.TL.standin ? '  · draft voices' : ''}`; };
const tick = () => { if (!playing) return; t = snd.error || snd.paused ? t0 + (performance.now() - w0) / 1000 : snd.currentTime; if (t >= FX.DUR - .02) return stop(); show(); requestAnimationFrame(tick); };
const play = () => { playing = true; btn.textContent = 'Pause'; snd.currentTime = t0 = t; w0 = performance.now(); snd.play().catch(() => { }); requestAnimationFrame(tick); }, stop = () => { playing = false; btn.textContent = 'Play'; snd.pause(); history.replaceState(0, '', '#t=' + t.toFixed(2)); show(); };
const go = v => { const p = playing; if (p) stop(); t = v; show(); history.replaceState(0, '', '#t=' + t.toFixed(2)); if (p) play(); };
btn.onclick = () => playing ? stop() : play(); seek.oninput = () => go(+seek.value);
addEventListener('keydown', e => { if (!window.READY) return; const S = window.VH_SCENES, i = S.findIndex(q => t >= q.t0 - 1e-6 && t < q.t1 - 1e-6), k = { ' ': () => btn.onclick(), ArrowRight: () => go(t + (e.shiftKey ? 1 : 1 / 30)), ArrowLeft: () => go(t - (e.shiftKey ? 1 : 1 / 30)), ArrowDown: () => S[i + 1] && go(S[i + 1].t0), ArrowUp: () => go(t - S[i].t0 > .6 || !i ? S[i].t0 : S[i - 1].t0) }[e.key]; if (k) { e.preventDefault(); k(); } });
addEventListener('mousemove', () => { bar.style.opacity = 1; clearTimeout(hide); hide = setTimeout(() => { if (playing) bar.style.opacity = 0; }, 2500); });
const wait = setInterval(() => { if (window.FAIL) { clearInterval(wait); info.textContent = ''; bar.replaceChildren(el('div', 'white-space:pre-wrap;color:#ffb9a0', 'The film did not start: ' + window.FAIL)); } else if (window.READY) { clearInterval(wait); btn.disabled = false; seek.max = FX.DUR; show(); } else info.textContent = `painting the sets... ${Math.round((window.LOADING || 0) * 100)}%`; }, 200);
})();
