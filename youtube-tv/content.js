// YouTube on TV is made for a remote: on the touch screen it adds ← (back, like the remote's Back key) and ✕ (back to
// the panel). If no video plays for IDLE_MIN minutes, it closes by itself.
(() => {
  const IDLE_MIN = 10;
  const close = () => chrome.runtime.sendMessage({ close: true });
  const back = () => {
    for (const type of ['keydown', 'keyup']) {
      const e = new KeyboardEvent(type, { key: 'Escape', code: 'Escape', bubbles: true, cancelable: true });
      Object.defineProperty(e, 'keyCode', { get: () => 27 });
      Object.defineProperty(e, 'which', { get: () => 27 });
      (document.activeElement || document.body).dispatchEvent(e);
    }
  };
  const btn = (txt, right, fn) => {   // both at the top right: on the left is YouTube's own menu
    const b = document.createElement('button');
    b.textContent = txt;
    b.style.cssText = `position:fixed;top:14px;right:${right}px;z-index:2147483647;width:56px;height:56px;` +
      'border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font:600 26px/56px sans-serif;opacity:.8;' +
      'touch-action:manipulation;cursor:pointer;';
    for (const t of ['pointerdown', 'mousedown', 'touchstart', 'click']) {
      b.addEventListener(t, (e) => { e.stopPropagation(); if (t === 'click') { e.preventDefault(); fn(); } }, true);
    }
    return b;
  };
  const add = () => { if (!document.body) return setTimeout(add, 300); document.body.append(btn('✕', 14, close), btn('←', 82, back)); };
  add();
  let idle = 0;
  setInterval(() => {
    const v = document.querySelector('video');
    idle = v && !v.paused && !v.ended ? 0 : idle + 0.5;
    if (idle >= IDLE_MIN) close();
  }, 30000);
})();
