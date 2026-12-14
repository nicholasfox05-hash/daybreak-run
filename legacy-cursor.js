// 06 and 07 requested capture on startup and on every fallback click.
// Keep those builds and peer groups intact while making their mouse lock opt-in.
(() => {
  const canvas = document.getElementById('screen');
  const hud = document.getElementById('hud');
  const overlay = document.getElementById('overlay');
  if (!canvas?.requestPointerLock || !hud || !overlay) return;
  const request = canvas.requestPointerLock.bind(canvas);
  const enabled = () =>
    !document.hidden &&
    document.hasFocus() &&
    !hud.hidden &&
    overlay.hidden &&
    !navigator.webdriver &&
    !matchMedia('(pointer:coarse)').matches;
  let authorized = false;
  const exit = () => {
    authorized = false;
    if (document.pointerLockElement === canvas) document.exitPointerLock();
  };
  const trigger = document.createElement('button');
  trigger.textContent = 'Capture mouse · L';
  trigger.title = 'Optional mouse lock. Esc releases the pointer.';
  trigger.style.cssText =
    'position:absolute;right:calc(2.2vw + 5em);top:3vh;padding:.55em .8em;pointer-events:auto;background:#091e2eef;border:1px solid #d5ebf66b;font-size:12px';
  hud.append(trigger);
  if (innerWidth < 650) {
    trigger.style.top = 'auto';
    trigger.style.bottom = '19%';
    trigger.style.right = '2.2vw';
  }
  const sync = () => {
    if (!enabled()) exit();
    trigger.hidden = !enabled() || authorized;
  };
  canvas.requestPointerLock = () => {
    sync();
    if (!authorized || !enabled()) return Promise.reject(new Error('Use Capture mouse or L'));
    return request();
  };
  function optIn(e) {
    if (!e.isTrusted || !enabled() || authorized) return;
    authorized = true;
    sync();
    // Route the request through the existing client's retry handler to keep
    // its lock state in sync. The middle button does not fire or aim.
    canvas.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'mouse', button: 1 }));
    if (!document.pointerLockElement)
      setTimeout(() => {
        if (!document.pointerLockElement) {
          authorized = false;
          sync();
        }
      }, 1200);
  }
  trigger.addEventListener('click', optIn);
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyL' && !e.repeat && !e.altKey && !e.ctrlKey && !e.metaKey) optIn(e);
  });
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement !== canvas) authorized = false;
    if (!authorized || !enabled()) exit();
    sync();
  });
  document.addEventListener('pointerlockerror', () => {
    authorized = false;
    sync();
  });
  for (const event of ['blur', 'pagehide']) window.addEventListener(event, exit);
  window.addEventListener('focus', sync);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) exit();
  });
  const watcher = new MutationObserver(sync);
  for (const node of [hud, overlay]) watcher.observe(node, { attributes: true, attributeFilter: ['hidden'] });
  sync();
})();
