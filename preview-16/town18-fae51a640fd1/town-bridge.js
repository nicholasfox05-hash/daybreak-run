// One same-origin frame, one admission, one match. All simulation and room
// packets still belong to the release client. The parent owns the party and saves.
const panels = { settings: 'controls', ladder: 'ladder', brief: 'brief11', career: 'career', audition: 'audition' };
const trips = { explore: 'explore12', campus: 'campus16', flight: 'fly' };
const byId = (id) => document.getElementById(id);

export function mountTown18() {
  if (window === parent || !window.frameElement || new URLSearchParams(location.search).get('v18') !== '1')
    return null;

  const launch = window.frameElement.__launch18 || {};
  const { activity, hero, mode, map, muted, guestName } = launch;
  const panel = Object.hasOwn(panels, activity);
  const trip = Object.hasOwn(trips, activity);
  const solo = launch.solo === true || panel || trip;
  const royale = mode === 'royale' && !trip;
  const site = Number.isInteger(map) ? map : 2; // Provence Road
  const bots = Math.min(3, Math.max(1, Number.isInteger(launch.bots) ? launch.bots : 3));
  const post = (efd18, data) => parent.postMessage({ efd18, ...data }, location.origin);
  const root = document.documentElement;
  root.dataset.town18 = 'loading';
  byId('lobby').hidden = true;

  let game, code, watching, timeout;
  let lockRequested = false;
  let lockConfirmed = false;
  let phase = 'loading';
  const close = (type, data) => {
    if (phase === 'closed') return;
    phase = 'closed';
    clearTimeout(timeout);
    watching?.disconnect();
    game?.close();
    if (document.pointerLockElement) document.exitPointerLock?.();
    post(type, data);
  };
  const error = (message) => close('error', { message });
  const exit = () => close('exit');
  function playing() {
    if (phase !== 'committed') return;
    clearTimeout(timeout);
    phase = 'playing';
    root.dataset.town18 = 'playing';
    post('playing');
  }

  function progress() {
    if (!game || phase === 'closed' || phase === 'playing') return;
    const state = game.read();
    if (!panel && state.unavailable) return error('Map unavailable. Check WebGL and try again.');
    if (phase === 'loading' || (!panel && state.loading) || state.connecting || state.reconnecting) return;
    // An open socket is insufficient. Wait for a validated lobby with our seat.
    if (!solo && (!state.admitted || state.code !== code)) return;
    if (state.hero !== hero || state.royale !== royale || (!royale && state.site !== site && !launch.legacy))
      return error('The match settings changed. Return to the lobby and try again.');
    if (phase === 'joining') {
      phase = 'ready';
      post('ready', { code, hero });
      return;
    }
    // The final guest's confirmation can reach the party before the server's
    // roster update reaches the host. Wait for both before sending a pick.
    if (phase !== 'committed' || solo) return;
    if (state.locked) {
      lockConfirmed = true;
      return;
    }
    if (lockConfirmed) return error('The host changed the match. Join the room again.');
    if (lockRequested) return;
    if (!launch.legacy && launch.count) {
      if (state.count > launch.count) return error('Another runner joined the match room.');
      if (state.count < launch.count) return;
    }
    lockRequested = true;
    game.lock();
  }

  async function commit() {
    if (phase !== 'ready') return;
    phase = 'committed';
    if (!solo) {
      if (!launch.legacy) timeout = setTimeout(() => error('The room could not start. Try again.'), 30000);
      return progress();
    }
    if (panel) {
      const overlay = byId('overlay');
      watching = new MutationObserver(() => {
        if (overlay.hidden) exit();
      });
      watching.observe(overlay, { attributes: true, attributeFilter: ['hidden'] });
      byId(panels[activity]).click();
      if (overlay.hidden) return error('This panel is unavailable.');
      return playing();
    }
    if (trip) {
      if (activity === 'flight') await game.flight();
      else byId(trips[activity]).click();
      if (!game.read().touring) return error('Could not start the visit.');
      return playing();
    }
    game.lock();
    game.start();
  }

  window.addEventListener('message', (e) => {
    if (e.source !== parent || e.origin !== location.origin) return;
    if (e.data?.efd18 === 'commit') commit().catch(() => error('Could not start the match.'));
    if (e.data?.efd18 === 'abort') exit();
  });
  window.addEventListener('error', () => {
    if (phase !== 'playing') error('Could not load the game. Please try again.');
  });
  // A parent message is not a user gesture. The regular in-game controls
  // handle pointer lock, and the first real input can resume Web Audio.
  for (const event of ['keydown', 'pointerdown'])
    window.addEventListener(event, () => game?.audio(), { once: true, capture: true });

  return {
    panel,
    town: map === 'downtown' || (launch.legacy && launch.town === '1') ? '1'
      : map === 'blackhawk' ? 'blackhawk' : undefined,
    async bind(api) {
      game = api;
      try {
        if (activity && !trip && !panel) return error('Unknown activity.');
        if (mode !== 'royale' && mode !== 'gun') return error('Unknown game mode.');
        if (!window.danville17?.record) return error('Player profile unavailable.');
        await window.danville17.ready;
        if (phase !== 'loading') return;
        if (!game.configure({ hero, royale, site, bots, muted, guestName }))
          return error('Choose an available runner and map.');
        phase = 'joining';
        if (!solo) {
          code = launch.code || (launch.host && game.makeCode());
          if (!game.validCode(code)) return error('Invalid match code.');
          game.connect(code, !!launch.host);
        }
        progress();
      } catch {
        error('Could not prepare the game. Please try again.');
      }
    },
    // Paint can run while the game is still setting its connection or view.
    changed: () => queueMicrotask(progress),
    committed: () => phase === 'committed',
    playing,
    exit,
    error,
    result(receipt, fallback) {
      if (phase !== 'playing') return;
      const stats = receipt?.guest || fallback();
      post('result', { result: {
        ...stats, mode: royale ? 'royale' : 'gun', map: royale ? map : stats.site,
        party: !solo, forfeit: !!receipt?.forfeit,
      } });
    },
  };
}
