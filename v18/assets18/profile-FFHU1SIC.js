const tt = Object.freeze([1, 3, 5, 7]), Ie = (t) => Number.isInteger(t) && t >= 0 && !tt.includes(t), Ae = (t) => Ie(t) ? t : 0, ce = () => ({ matches: 0, wins: 0, kills: 0, outs: 0, powers: 0, best: 0, xp: 0 });
function Le() {
  return {
    xp: 0,
    badge: 0,
    modes: { friends: ce(), bots: ce() },
    runners: {},
    daily: null,
    history: []
  };
}
function xe(t, o = !1) {
  let d = o ? 100 : 140, p = 1;
  const l = o ? 50 : 30, c = o ? 10 : 300;
  for (; t >= d && p < c; )
    t -= d, d = o ? d + l : Math.min(d + l, 1610), p++;
  const w = p === c;
  return { level: p, need: d, current: w ? d : t, max: w, percent: w ? 100 : Math.floor(100 * t / d) };
}
const Ne = [
  { name: "Sunrise", color: "#ff844d", level: 1, shape: 0 },
  { name: "Pacific", color: "#56e5fa", level: 2, shape: 1 },
  { name: "Afterglow", color: "#fd7fb6", level: 4, shape: 2 },
  { name: "High voltage", color: "#ebee59", level: 7, shape: 3 },
  { name: "Night shift", color: "#b69aff", level: 12, shape: 1 },
  { name: "Gold rush", color: "#ffc743", level: 20, shape: 2 },
  { name: "Evergreen", color: "#56ffc3", level: 35, shape: 0 },
  { name: "Summit", color: "#f1fbff", level: 50, shape: 3 }
];
function nt(t, o) {
  if (!Number.isInteger(t) || t < 0) return null;
  if (Ne[t]) return Ne[t];
  const d = t - Ne.length, p = Ie(d) && o[d];
  return p ? { hero: d, name: p.name + " ace", color: p.color, shape: 4 } : null;
}
function ot(t, o) {
  return !!o && (o.level ? xe(t.xp).level >= o.level : xe(t.runners[o.hero]?.xp || 0, !0).level >= 3);
}
const it = [
  ["Clock in", "matches", 1, 35],
  ["Hat trick", "kills", 3, 40],
  ["Power play", "powers", 2, 40],
  ["Double shift", "matches", 2, 60],
  ["Clean sweep", "wins", 1, 75],
  ["On a roll", "kills", 10, 65],
  ["Overtime", "matches", 3, 75],
  ["Encore", "powers", 4, 60],
  ["Rising star", "kills", 6, 50]
], _e = (t) => Math.floor(t / 864e5);
function rt(t, o = Date.now()) {
  const d = _e(o), p = t.daily?.day === d ? t.daily : {};
  return Array.from({ length: 3 }, (l, c) => {
    const [w, O, s, N] = it[(d + c * 2) % 3 * 3 + c], C = { matches: "matches", kills: "eliminations", wins: "wins", powers: "abilities used" }[O];
    return {
      name: w,
      key: O,
      goal: s,
      reward: N,
      label: s === 1 ? C.replace(/matches/, "match").replace(/wins/, "win") : C,
      value: Math.min(s, p[O] || 0)
    };
  });
}
function De(t, o) {
  const d = t.history.find((v) => v.id === o.id);
  if (d) return d;
  const p = t.xp, l = _e(o.at), c = rt(t, o.at), w = t.runners[o.hero] ??= ce(), O = w.xp, s = t.daily?.day === l ? t.daily : t.daily = { day: l, ...ce() }, N = Number(o.won), C = o.mode === "friends" ? 60 : 30, x = Math.min(o.kills, 25) * (o.mode === "friends" ? 8 : 4), j = N * (o.mode === "friends" ? 70 : 35), I = o.place ? t.royale ??= { friends: ce(), bots: ce() } : t.modes;
  for (const v of [s, w, I[o.mode]])
    v.matches++, v.wins += N, v.kills += o.kills, v.powers += o.powers, v.outs += o.outs, v.best = Math.max(v.best, o.score);
  const T = c.filter((v) => v.value < v.goal && s[v.key] >= v.goal), K = T.reduce((v, V) => v + V.reward, 0), S = C + x + j, D = S + K;
  w.xp += S, t.xp += D, I[o.mode].xp += D;
  const y = {
    ...o,
    before: p,
    startMastery: O,
    base: C,
    action: x,
    victory: j,
    bonus: K,
    mastery: S,
    xp: D,
    completed: T.map((v) => v.name)
  };
  return t.history = [y, ...t.history].slice(0, 10), y;
}
const st = ":host{all:initial;--a: var(--tint, #ffcb5a);--b: #233f48;--t: #b9d0d3}*{box-sizing:border-box}dialog{color:#fff9e8;background:linear-gradient(136deg,#183138,#0a191f 83%);border:1px solid #adcccf44;border-radius:5px;width:min(552px,94vw);max-width:calc(100vw - 12px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px));padding:clamp(14px,3.6vw,30px);max-height:calc(100dvh - 24px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));box-shadow:0 32px 110px #0009;font:500 16px/1.4 Barlow,system-ui,sans-serif;font-variant-numeric:tabular-nums;overflow:auto;color-scheme:dark;overscroll-behavior:contain;scrollbar-width:thin;-webkit-user-select:text;user-select:text}dialog::backdrop{background:#040910c9;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}h1,h2,b,strong{font-weight:800;line-height:1.12}h1{margin:6px 0 0;font:400 clamp(25px,6vw,38px)/1.12 Anton,Impact,system-ui;overflow-wrap:anywhere;letter-spacing:-.012em}h2{font:400 23px/1.12 Cond,Barlow Condensed,system-ui;margin:20px 0 0}p,.tip{color:#cedee2;font-size:16px;margin:16px 0}header,.row,article,section,nav,.account,.settings,.xp{display:flex;align-items:center;gap:9px}header,.xp,.account{justify-content:space-between}header{padding-bottom:14px;border-bottom:1px solid #ffffff1c}small{font-size:13px;color:var(--t);font-weight:600}header small{font:400 14px Cond,Barlow Condensed,system-ui;color:var(--a);letter-spacing:.15em}button,input,select{font:inherit;outline-offset:3px;color:inherit;background:var(--b);padding:10px 13px;border:1px solid transparent;border-radius:3px;min-width:0}button,summary{cursor:pointer;font:400 17px/1.15 Cond,Barlow Condensed,system-ui;letter-spacing:.025em;text-transform:uppercase;transition:background .15s,transform .14s;touch-action:manipulation;min-height:44px}button{overflow-wrap:anywhere;text-wrap:balance;max-width:100%}button:active{transform:scale(.97)}button:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #fff;outline-offset:2px}button:hover,summary:hover{background:#365166}header button{font-size:25px;line-height:1;width:44px;flex:none;padding:5px}button.yes{background:var(--a);color:#1d100a}button.yes:hover{background:#ffbb8b}input,select{background:#09131c;border-color:#425566;flex:1;font-size:16px;min-height:44px}input::placeholder{color:#91a5b3}label{display:block;font-weight:600;font-size:14px;margin-bottom:7px}form+form,.account{border-top:1px solid #ffffff1e;margin-top:20px;padding-top:16px}form small{display:block;margin-top:7px}.account,.settings{flex-wrap:wrap}.settings{margin:16px 0;gap:8px 16px}.settings label{font-weight:500;cursor:pointer;color:#d6e0e8}input[type=checkbox]{width:18px;min-height:0;height:18px;margin-right:6px;accent-color:var(--a);vertical-align:middle}output{display:block;color:#ffd0ab;font-size:15px;min-height:20px;margin-top:10px}section{margin:14px 0 20px}img{border-radius:4px;object-fit:cover;object-position:center 24%;height:48px;width:48px;background:#243848}.person{display:grid;gap:2px;flex:1;min-width:92px;overflow-wrap:anywhere}.person span{font-size:14px;color:var(--t)}.person span.on{color:#7ff0c0}#myCode,code{font:700 16px monospace;letter-spacing:.06em}code{overflow-wrap:anywhere;display:block;padding:16px;background:#09131c;border-radius:8px;margin-bottom:20px;color:#ffe2cd}nav{gap:0;border-bottom:1px solid #ffffff22}nav button{flex:1;background:none;border-radius:0;color:var(--t);border-bottom:2px solid transparent;padding-inline:4px}nav button.active{border-color:var(--a);color:var(--a)}.list{margin-top:14px}article{padding:10px 0;border-bottom:1px solid #ffffff16;flex-wrap:wrap}article img{width:40px;height:40px}article button,section button{font-size:16px;padding:9px 11px}summary{list-style:none;padding:8px;border-radius:5px;min-width:44px;display:grid;place-content:center}details[open]{flex-basis:100%;display:flex;justify-content:end}.empty{color:var(--t);margin:20px 0 0;padding:14px;border:1px dashed #ffffff26;border-radius:8px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:18px 0}.stats>div{background:#29475070;border-radius:3px;padding:11px;display:grid;gap:5px}strong{font:400 26px/1.2 Cond,Barlow Condensed,system-ui;color:#fff}.stats span{font-size:14px;font-weight:700}.xp{font-size:15px;color:#d9e9f3}progress{width:100%;accent-color:var(--a);margin:6px 0 14px;height:10px}.google:not(:empty){margin:10px 0 16px}.account .google,.account p{margin:0}@media(max-width:460px){section{flex-wrap:wrap}section img{display:none}article button,section button{padding:8px;font-size:15px}article img{width:30px;height:34px}#myCode{font-size:14px}.stats>div{padding:7px}input,select,button{padding:9px 7px;font-size:16px}.stats span{font-size:13px}.stats small{font-size:12px}.row{gap:5px}}#alert17{position:fixed;top:clamp(60px,10vh,100px);right:3vw;max-width:90vw;z-index:60;box-shadow:0 8px 28px #0005;background:#132431;color:#fff;border:1px solid #ff915a;border-left:4px solid #ff915a;font:600 14px/1.5 system-ui;padding:12px 16px}#alert17:hover{background:#264255}@media(max-width:440px){section{gap:5px}section button{padding:7px 5px;font-size:14px}}a{font-size:14px;color:var(--t);text-underline-offset:3px}a:hover{color:#fff}.google iframe{color-scheme:light}.google:not(:empty){width:max-content;max-width:100%;margin-inline:auto}.settings label{display:flex;align-items:center;min-height:44px;margin:0}.settings{margin:8px 0}.account{gap:12px}.person b{font-weight:600;font-size:17px}.pending:not(:empty){display:flex;gap:12px;justify-content:space-between;align-items:center;color:var(--a);margin-top:12px}.tip:has(button){display:flex;align-items:center;gap:12px}.tip button{flex:none}@media(max-width:460px){article:has([data-act=join]) .person,article:has([data-act=accept]) .person{flex-basis:calc(100% - 44px)}article:has([data-act=join])>button,article:has([data-act=accept])>button{flex:1}}@media(max-width:380px){dialog{padding:12px}.row{flex-wrap:wrap}input:not([type=checkbox]),select{min-width:min(130px,100%)}nav button{font-size:15px}.stats strong small{display:block}.stats>div{padding:6px}.person{min-width:106px}section button{padding:6px}}@media(prefers-reduced-motion:reduce){*{transition:none!important;transform:none!important}}", at = [
  ["Day One", 0, "b9d1e1", "f67739", 0],
  ["First Light", 2, "ff7744", "ffed94", 4],
  ["Sea Glass", 1, "148686", "8bffe9", 2],
  ["Redwood", 1, "713425", "ffb579", 1],
  ["Backspin", 1, "373b80", "ceff6e", 3],
  ["Night Swim", 2, "224295", "57eaff", 5],
  ["Sunburst", 3, "eb4359", "ffbf36", 6],
  ["Switchback", 2, "a0becd", "e9ffed", 7],
  ["Blue Hour", 2, "2027a4", "a39dff", 0],
  ["Lemon Drop", 2, "b1b732", "ffff90", 4],
  ["Overcast", 2, "37405d", "adf3ff", 1],
  ["Diablo", 4, "961632", "ff9232", 6],
  ["Tidepool", 2, "00436e", "69e2c0", 3],
  ["Confetti", 3, "8f4bc5", "ffaeff", 7],
  ["Sundown", 3, "d5447d", "ffb683", 2],
  ["High Voltage", 3, "444072", "c7ff38", 5],
  ["Starfall", 4, "4535a7", "fcdb92", 4],
  ["Milk Run", 3, "faf6e8", "f582bd", 1],
  ["Afterparty", 3, "b52a9d", "63eeff", 0],
  ["Black Ice", 3, "193050", "7cd8ff", 6],
  ["Lava Lamp", 3, "d93538", "ffd351", 5],
  ["Monarch", 4, "b24218", "ffe880", 3],
  ["Solar Wind", 4, "ffc000", "fff9a5", 7],
  ["Juniper", 3, "007565", "7bff89", 4],
  ["Catseye", 4, "561789", "ffc555", 2],
  ["Supernova", 4, "2351aa", "ffa3d5", 6],
  ["Ghost Town", 5, "577586", "e1fff6", 0],
  ["Cherry Bomb", 4, "b7173d", "ffc499", 5],
  ["Heat Mirage", 4, "da5629", "f9ec69", 1],
  ["Aurora", 5, "3357bb", "48ffc8", 3],
  ["Royal Flush", 5, "561eaa", "ffdf68", 7],
  ["Eclipse", 5, "272344", "ff648c", 6]
], Ve = at.map(([t, o, d, p, l], c) => ({
  id: c,
  name: t,
  rank: o,
  base: "#" + d,
  glint: "#" + p,
  form: l
}));
function ct(t, o, d) {
  return Number.isInteger(t) && !!Ve[t] && (t === 0 || (t === 1 ? !1 : !!o.chests?.slice(0, o.opened || 0).includes(t)));
}
function lt(t, o) {
  return !Number.isInteger(o) || o < 0 || !t.chests?.[o] || o > (t.opened || 0) ? !1 : (t.opened = Math.max(t.opened || 0, o + 1), !0);
}
function Oe(t, o = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) {
  const d = Math.floor(xe(t.xp).level / 10);
  if (!d) return !1;
  const p = t.chests ??= [];
  if (p.length >= d) return !1;
  const l = Ve.slice(2).filter((w) => !p.includes(w.id)), c = (w) => [0, 0, 8, 5, 3, 1][w.rank] || 10;
  for (; p.length < d && l.length; ) {
    let w = o() * l.reduce((s, N) => s + c(N), 0);
    const O = l.findIndex((s) => (w -= c(s)) < 0);
    p.push(l.splice(O, 1)[0].id);
  }
  return !0;
}
const Ce = /* @__PURE__ */ new Map(), $e = {
  getItem(t) {
    if (Ce.has(t)) return Ce.get(t);
    try {
      return localStorage.getItem(t);
    } catch {
      return null;
    }
  },
  setItem(t, o) {
    try {
      localStorage.setItem(t, o), Ce.delete(t);
    } catch {
      Ce.set(t, String(o));
    }
  }
}, dt = [
  ["electric", "Power nap", "Time a perfect fix or quick start.", (t) => t.clean > 0],
  ["quiz", "Who told you?", "Get three calls right in a row.", (t) => t.record >= 3],
  ["twin", "Seeing double", "Break a chase with a tape.", (t) => t.fooled > 0],
  ["ride", "Two wheels", "Escape the neighborhood.", (t, o) => o],
  ["ghost", "Nobody home", "Escape without getting caught.", (t, o) => o && !t.grabs]
];
function ft(t) {
  return $e.getItem("seek17-take-" + t) === "yes" || !!globalThis.danville17?.hasNightUnlock?.("outtakes", t);
}
const ut = [
  ["radio", "Live on air", "Bring the interview to the getaway car.", "lure"],
  ["solo", "One-man show", "Send Sears to the phone in solo play.", "search"],
  ["phone", "Wrong number", "Use the recording to distract Sears by phone.", "steps"],
  ["rescue", "Second chance", "Get a friend out of the interview chair.", "interview"],
  ["quiet", "Quiet getaway", "Escape without stealing the interview.", "escape"],
  ["clean", "Lights out", "Finish a fuse in the green zone.", "lights"]
], pt = "seek17-night-scenes";
let ht = {};
function gt() {
  try {
    const t = JSON.parse($e.getItem(pt));
    if (t && typeof t == "object" && !Array.isArray(t)) return t;
  } catch {
  }
  return ht;
}
function mt(t) {
  return !!gt()[t] || !!globalThis.danville17?.hasNightUnlock?.("tapes", t);
}
const Ue = (t) => t.map(([o]) => o), Me = { tapes: Ue(ut), outtakes: Ue(dt) }, ye = () => ({ tapes: [], outtakes: [] });
function je() {
  return {
    tapes: Me.tapes.filter(mt),
    outtakes: Me.outtakes.filter(ft)
  };
}
function bt(t, o) {
  return {
    tapes: t.tapes.filter((d) => !o.tapes.includes(d)),
    outtakes: t.outtakes.filter((d) => !o.outtakes.includes(d))
  };
}
function vt(t, o) {
  if (!o || Object.keys(o).length !== 2) return null;
  const d = ye();
  for (const [p, l] of Object.entries(Me)) {
    const c = o[p];
    if (!Array.isArray(c) || c.length > 32 || c.some((w) => !l.includes(w))) return null;
    d[p] = l.filter((w) => t?.[p]?.includes(w) || c.includes(w));
  }
  return d;
}
function Fe(t, o) {
  const d = t.night ??= { matches: 0, wins: 0, saves: 0, best: 0, xp: 0 }, p = 30 + (o.won ? 65 : 0) + Math.min(25, o.saves * 5), l = t.xp;
  return d.matches++, d.wins += Number(o.won), d.saves += o.saves, d.best = Math.max(d.best, o.points), d.xp += p, t.xp += p, { ...o, before: l, xp: p };
}
const ve = "efd:session:17", we = "daybreak-guest-career-11", Z = (t) => !!t.room && t.expires > Date.now(), Te = ["record", "night"], he = (t) => {
  try {
    return localStorage.getItem(t);
  } catch {
    return;
  }
}, Ge = (t, o) => {
  try {
    return o ? localStorage.setItem(t, o) : localStorage.removeItem(t), !0;
  } catch {
    return !1;
  }
}, yt = (t) => Ge(we, JSON.stringify(t));
function qe(t) {
  try {
    const o = JSON.parse(t ?? he("daybreak-guest-career-10")), d = (l) => Number.isSafeInteger(l) && l >= 0, p = (l) => l && Object.keys(ce()).every((c) => d(l[c]));
    return !o || !d(o.xp) || !d(o.badge) || !p(o.modes?.friends) || !p(o.modes?.bots) || o.royale && (!p(o.royale.friends) || !p(o.royale.bots)) || o.daily && !p(o.daily) || !o.runners || !Object.values(o.runners).every(p) || !Array.isArray(o.history) || o.history.length > 10 || o.history.some(
      (l) => !l || !d(l.hero) || l.hero >= 10 || !d(l.xp) || !d(l.site) || !d(l.score) || !["bots", "friends"].includes(l.mode) || l.place != null && (!d(l.place) || !l.place || l.place > 50)
    ) ? Le() : ((Oe(o) || !t) && yt(o), o);
  } catch {
    return Le();
  }
}
function wt(t, o, d, p) {
  const l = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Set();
  let O = he(ve) || "", s = O, N = !1, C = s ? "restoring" : "guest", x = null, j = he(we), I = qe(j);
  const T = /* @__PURE__ */ new Map();
  let K = null, S = 0, D = 0, y = Promise.resolve(), v, V = je(), $, q = "";
  function M() {
    const r = x?.contacts ?? [];
    return structuredClone({
      status: C,
      profile: x,
      career: x?.career ?? I,
      contacts: r,
      reward: K,
      notifications: r.filter((f) => Z(f) || f.kind === "incoming"),
      collections: { device: V, account: x ? x.career.collection || ye() : null },
      pending: [...c].map(([f, a]) => ({ id: f, status: a.status }))
    });
  }
  function G() {
    clearTimeout($);
    const r = x?.contacts.flatMap((a) => [a.expires, a.sentExpires]).filter((a) => a > Date.now());
    r?.length && ($ = setTimeout(G, Math.max(1, Math.min(...r) - Date.now() + 1)));
    const f = M();
    for (const a of l)
      try {
        a(f);
      } catch (m) {
        console.error("Profile listener failed", m);
      }
  }
  function L(r) {
    return l.add(r), r(M()), () => l.delete(r);
  }
  function te(r, f) {
    S++, D++, y = Promise.resolve(), v = null, s = r, C = f, N = !1, x = K = null, q = "", c.clear(), w.clear(), p(), G();
  }
  function X() {
    const r = he(ve);
    return r === void 0 || (r || "") === O ? !0 : (O = r || "", te(O, O ? "restoring" : "guest"), O && W("get").catch(() => {
    }), !1);
  }
  function le(r) {
    Ge(ve, r) && (O = r);
  }
  function R() {
    if (q)
      try {
        c.size ? sessionStorage.setItem(
          q,
          JSON.stringify([...c.values()].map(({ op: r, fields: f }) => ({ op: r, fields: f })))
        ) : sessionStorage.removeItem(q);
      } catch {
      }
  }
  async function ke(r) {
    if (!(q || !s))
      try {
        const f = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("efd:retry:" + s));
        if (S !== r || q) return;
        q = "efd:pending:18:" + Array.from(new Uint8Array(f), (a) => a.toString(16).padStart(2, "0")).join("");
        for (const { op: a, fields: m } of JSON.parse(sessionStorage.getItem(q) || "[]"))
          Te.includes(a) && m?.result?.id && !c.has(m.result.id) && c.set(m.result.id, { op: a, fields: m, status: "failed" });
      } catch {
      }
  }
  async function B(r, f, a, m) {
    if (a !== S || !X()) return !1;
    const k = () => a === S && (r !== "get" || m === D) && X();
    let E;
    try {
      const ee = await fetch(t + "/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, op: r, session: s, lobbyVersion: 18 }),
        signal: AbortSignal.timeout(r === "roomTicket" ? 4500 : 1e4),
        keepalive: Te.includes(r) || r === "logout" || r === "dismiss"
      });
      if (E = await ee.json(), !ee.ok || !E || !E.error && !["roomTicket", "logout"].includes(r) && (!E.id || !E.career || !Array.isArray(E.contacts)))
        throw Error("Profile unavailable.");
    } catch {
      if (!k()) return !1;
      throw s && C !== "offline" && (C = "offline", G()), Error("Can’t reach profiles. Please retry.");
    }
    if (!k()) return !1;
    if (E.error)
      throw E.error === "Sign in again." ? (le(""), te("", "expired")) : C === "restoring" && (C = "offline", G()), Error(E.error);
    if (r === "roomTicket") return E.ticket;
    if (r === "logout")
      return le(""), te("", "guest"), window.google?.accounts?.id.disableAutoSelect(), !0;
    const { session: z, recovery: U, receipt: se, ...ne } = E;
    z && (s = z, N = !1, S++, D++, q = "", (!x || x.id !== ne.id) && (K = null, w.clear(), c.clear()), le(z));
    const oe = S;
    if (q || await ke(oe), oe !== S || !X() || !z && !k()) return !1;
    U && d(U);
    const pe = C !== "signedIn" || JSON.stringify(x) !== JSON.stringify(ne);
    return x = ne, C = "signedIn", pe && !Te.includes(r) && G(), se || !0;
  }
  function W(r, f = {}) {
    const a = S;
    if (r === "roomTicket") return B(r, f, a);
    if (r === "get") {
      if (!s) return Promise.resolve(!1);
      if (v) return v;
      const k = D, E = y.then(() => k === D && B(r, f, a, k));
      v = E;
      const z = () => {
        v === E && (v = null);
      };
      return E.then(z, z), E;
    }
    D++, v = null;
    const m = y.then(() => B(r, f, a));
    return y = m.catch(() => {
    }), m;
  }
  function de(r, f) {
    w.has(r) || (w.add(r), K = { id: r, ...f }, G(), window.dispatchEvent(new CustomEvent("danville:reward", { detail: structuredClone(K) })));
  }
  function fe(r, f, a) {
    if (!(r.history.some((m) => m.id === a.id) || r.nightIds?.includes(a.id)))
      return f ? (r.nightIds = [a.id, ...r.nightIds ?? []].slice(0, 100), Fe(r, a)) : De(r, a);
  }
  function ue() {
    const r = he(we);
    if (r === void 0 || r === j) return;
    const f = r === null && j !== void 0;
    if (j = r, f) {
      T.clear(), I = Le();
      return;
    }
    const a = qe(r);
    if (T.size) {
      for (const { night: k, result: E } of T.values()) fe(a, k, E);
      const m = Math.floor(xe(a.xp).level / 10);
      for (const k of I.chests?.slice(a.chests?.length ?? 0, m) ?? [])
        (a.chests ??= []).includes(k) || a.chests.push(k);
      Oe(a);
    }
    I = a;
  }
  function re(r) {
    const f = JSON.stringify(r);
    return Ge(we, f) ? (j = f, T.clear(), !0) : !1;
  }
  async function ge(r, f = !1) {
    const a = c.get(r);
    if (!a || a.status === "saving" || !x) return !1;
    a.status = "saving", R(), G();
    try {
      const m = await W(a.op, a.fields);
      if (c.get(r) !== a || !m) return !1;
      const k = m.id === r ? m : x.career.history.find((E) => E.id === r);
      if (!k) throw Error("Waiting for the match receipt.");
      return c.delete(r), R(), de(r, { row: k, career: x.career, local: !1, saved: !0 }), !0;
    } catch (m) {
      if (c.get(r) !== a) return !1;
      throw a.status = "failed", G(), f && setTimeout(() => {
        c.get(r) === a && a.status === "failed" && ge(r).catch(() => {
        });
      }, 3500), m;
    }
  }
  function _(r, f, a) {
    if (!f?.id || !X() || !x && s) return;
    const m = r === "night", { id: k, hero: E, site: z, mode: U, place: se, kills: ne, outs: oe, score: pe, powers: ee, points: Y, saves: Pe } = f;
    if (w.has(k) || c.has(k)) return;
    const ae = {
      id: k,
      hero: E,
      at: f.at || Date.now(),
      won: f.won === !0,
      ...m ? { points: Y || 0, saves: Pe || 0 } : { site: z, mode: U, ...se ? { place: se } : {}, kills: ne, outs: oe, score: pe, powers: ee }
    };
    m && (V = je()), x || ue();
    const e = structuredClone(x?.career ?? I);
    if (x) {
      const g = m ? Fe(e, ae) : De(e, ae), u = { result: ae, ...a ? { collection: a } : {} };
      return c.set(k, { op: r, fields: u, status: "pending" }), ge(k, !0).catch(() => {
      }), { row: g, career: e, local: !1, saved: !1 };
    }
    const n = fe(e, m, ae);
    if (!n) return;
    Oe(e), I = e;
    const i = { row: n, career: e, local: !0, saved: re(I) };
    return i.saved || T.set(k, { night: m, result: ae }), de(k, i), structuredClone(i);
  }
  function J() {
    const r = S, f = () => r === S && X();
    let a = ye();
    return {
      current: f,
      record: (m) => f() ? _("record", m) : void 0,
      hasNightUnlock: (m, k) => f() && !!x?.career.collection?.[m]?.includes(k),
      earnNightUnlock(m, k) {
        !f() || !x || !Object.hasOwn(a, m) || (a = vt(a, { ...ye(), [m]: [k] }) || a);
      },
      recordNight(m) {
        if (!f()) return;
        const k = a;
        return a = ye(), _("night", m, k);
      }
    };
  }
  async function me(r, f) {
    if (!X()) return !1;
    if (x) return !!await W(r, f);
    if (s) throw Error("Wait for your profile or continue as a guest.");
    ue();
    const a = structuredClone(I);
    if (r === "knife" && ct(f.knife, a)) a.knife = f.knife;
    else if (r === "equip" && ot(
      a,
      nt(
        f.badge,
        o.map((m) => ({ name: m }))
      )
    ))
      a.badge = f.badge;
    else if (r !== "openChest" || !lt(a, f.index))
      throw Error("That reward is unavailable.");
    if (!re(a)) throw Error("Couldn’t save changes on this device.");
    return I = a, G(), !0;
  }
  function Se(r) {
    return r ? ge(r) : (N && te(he(ve) || "", "restoring"), s ? (x || (C = "restoring", G()), W("get")) : (C = "guest", G(), Promise.resolve(!1)));
  }
  function Ee() {
    if (C !== "offline" && C !== "restoring" && C !== "expired") return;
    const r = !!s;
    te("", "guest"), N = r;
  }
  window.addEventListener("storage", (r) => {
    (r.key === ve || r.key === null) && X(), (r.key === we || r.key === null) && (ue(), x || G()), (r.key === null || r.key === "seek17-night-scenes" || r.key.startsWith("seek17-take-")) && (V = je(), G());
  }), window.addEventListener("online", () => {
    s && C === "offline" && W("get").catch(() => {
    });
  });
  const be = s ? W("get").catch(() => !1) : Promise.resolve(!0);
  return {
    snapshot: M,
    subscribe: L,
    request: W,
    ready: be,
    retry: Se,
    continueAsGuest: Ee,
    bindGame: J,
    cosmetic: me,
    record: _,
    hasSession: () => !!s,
    suspended: () => N,
    epoch: () => S
  };
}
const Be = "https://danville-people-17.nicholasfox05.workers.dev".replace(/\/$/, ""), Je = [
  "Cargo Dog",
  "Andrew",
  "Roof Dog",
  "Keston",
  "Ava",
  "Nick",
  "Garlic Bread",
  "Alec",
  "Sears",
  "Stuart"
], He = [
  "cargo-dog",
  "andrew",
  "roof-dog",
  "keston",
  "ava-heavy",
  "nick",
  "garlic",
  "alec",
  "sears",
  "stuart"
], Ke = { seek: "Sears & Seek", gun: "Gun Game", royale: "Battle Royale" }, A = (t) => document.getElementById(t), F = !!A("menu") && !!A("party"), Q = !!A("app18"), Xe = new URLSearchParams(location.search).get("v18") === "1";
function xt(t) {
  const o = t.connectGame();
  let d;
  const p = o.subscribe(() => {
    d?.onProfile?.(), F && window.dispatchEvent(new Event("seek-social"));
  });
  return window.addEventListener("pagehide", p, { once: !0 }), {
    ...o,
    startNight() {
    },
    lobby() {
    },
    town(l) {
      return d = l, {
        session: () => {
        },
        profile: o.name,
        accountId: o.roomUser,
        career: () => o.snapshot().career,
        setKnife: o.setKnife,
        openChest: o.openChest,
        equip: o.equip
      };
    },
    join(l, c, w) {
      w(l);
    }
  };
}
function kt() {
  const t = {}, o = document.createElement("div");
  o.id = "people17", document.body.append(o);
  const d = o.attachShadow({ mode: "open" });
  d.innerHTML = "<style>" + st + '</style><dialog aria-labelledby="heading"><header><div><small>ESCAPE FROM DANVILLE</small><h1 id="heading">Players</h1></div><button type="button" aria-label="Close" data-act="close">×</button></header><main></main><output role="status"></output><a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></dialog>';
  const p = document.createElement("button");
  p.id = "alert17", p.hidden = !0, p.onclick = () => U(), d.append(p);
  const l = (e) => d.querySelector(e), c = l("dialog"), w = l("main"), O = l("output");
  let s, N, C = "", x, j, I = "friends", T = !1, K = "", S, D = !1;
  const y = wt(
    Be,
    Je,
    (e) => {
      j = e;
    },
    () => {
      j = "", $ = "", K = "";
    }
  ), { request: v, ready: V } = y;
  let $ = new URLSearchParams(location.search).get("friend")?.toUpperCase();
  /^[A-F0-9]{10}$/.test($) || ($ = "");
  let q;
  const M = (e) => {
    clearTimeout(q), O.textContent = e, e && (q = setTimeout(() => O.textContent = "", 6500));
  }, G = () => s?.name, L = (e, n, i = "", g = "") => '<button type="button" data-act="' + e + '" data-id="' + i + '" class="' + g + '">' + n + "</button>", te = (e) => '<img alt="" src="' + (Q ? "/preview-16/" : "./") + (He[Ae(e)] || He[0]) + '-small.webp">', X = (e, n, i = "", g = 12) => '<input autocomplete="off" name="' + e + '" aria-label="' + n + '" placeholder="' + n + '" required maxlength="' + g + '" value="' + i + '">', le = (e = "") => X("handle", "Player name", e), R = () => s?.contacts || [], ke = (e) => Ke[e.inviteMode || e.room.split(":")[0]] || "Danville party", B = () => {
    if (Q) return t.getParty?.()?.inviteCode || "";
    if (F) {
      const u = A("party").dataset.invite;
      return u ? "seek:" + u : "";
    }
    const e = N?.getRoom()?.code;
    if (!e) return "";
    const n = N.url(e), i = new URL(n), g = i.searchParams.get("town") || "local";
    return [i.searchParams.get("mode") === "gun" ? "gun" : "royale", g, e].join(":");
  }, W = (e) => ({ other: e.id, room: e.room, expires: e.expires }), de = "efd:pendingInvite:18";
  function fe() {
    if (!(!s || Q || !B()))
      try {
        const e = JSON.parse(sessionStorage.getItem(de));
        if (e?.owner !== s.id || e.room !== B()) return;
        sessionStorage.removeItem(de), v("dismiss", W(e)).catch(() => {
        });
      } catch {
      }
  }
  async function ue(e) {
    if (D) return !1;
    if (!Z(e)) throw Error("That invite expired. Ask for another.");
    const [n, i, g] = e.room.split(":"), u = n === "party" ? t.joinParty : t.joinLegacy;
    if (u) {
      const P = y.epoch();
      D = !0;
      try {
        if (M("Checking the invitation…"), !await v("get") || y.epoch() !== P) return !1;
        if (!R().some(
          (ie) => ie.id === e.id && ie.room === e.room && ie.expires === e.expires && Z(ie)
        ))
          throw Error("That invitation is no longer available.");
        return c.close(), !await u(n === "party" ? i : e.room, e) || y.epoch() !== P ? !1 : (await v("dismiss", W(e)), !0);
      } finally {
        D = !1;
      }
    }
    if (n === "party") throw Error("Open the new lobby to join this party.");
    const h = new URL(n === "seek" ? "/seek/" : "/", location.origin);
    n !== "seek" && (h.searchParams.set("mode", n), i !== "local" && h.searchParams.set("town", i), h.searchParams.set("server", "hosted")), h.hash = "room=" + (g || i), h.searchParams.set("join", "1");
    try {
      sessionStorage.setItem("efd:join17", h.hash);
    } catch {
    }
    try {
      sessionStorage.setItem(
        de,
        JSON.stringify({ owner: s.id, id: e.id, room: e.room, expires: e.expires })
      );
    } catch {
    }
    return location.assign(h.href), !1;
  }
  function re() {
    if (Q) return;
    fe(), F && window.dispatchEvent(new Event("seek-social"));
    const e = R().filter((P) => Z(P) || P.kind === "incoming"), n = e.length, i = l("#alert17"), g = F ? !A("menu").hidden : document.body.dataset.view === "lobby";
    if (n && g && !c.open && !A("party")?.open && (!A("overlay") || A("overlay").hidden)) {
      const P = e.find(Z) || e[0];
      i.textContent = Z(P) ? P.name + " invited you to " + ke(P) + "   ›" : P.name + " sent you a friend request   ›", i.hidden = !1;
    } else i.hidden = !0;
    const u = s ? s.name : "Profile & friends", h = A(F ? "nightProfile" : "social");
    if (h)
      if (h.hidden = !1, h.title = u + " · Friends" + (n ? " (" + n + " new)" : ""), F) {
        h.textContent = (s ? u + " · Friends" : u) + (n ? "  • " + n : "");
        const P = A("invite17");
        P && ((P.querySelector("span") || P).textContent = n ? "Friends (" + n + ")" : s ? "Invite friends" : "Sign in");
      } else
        A("socialName").textContent = s ? u : "Friends", A("friendCount").hidden = !n, A("friendCount").textContent = n || "";
  }
  function ge(e) {
    const n = s, i = S;
    S = e, s = S.profile;
    const g = s && !n, u = g || n?.id !== s?.id || s?.name !== n?.name || s?.hero !== n?.hero || JSON.stringify(s?.career) !== JSON.stringify(n?.career);
    if (g && N?.canPlay?.() && !N.getRoom?.() && N.choose(Ae(s.hero)), re(), u && N?.onProfile?.(), c.open) {
      const h = u || n?.visible !== s?.visible || n?.invites !== s?.invites || n?.linked !== s?.linked;
      n?.id !== s?.id || i?.status !== S.status || I === "profile" && h && !l('form[data-op="save"][data-dirty]') || I === "collection" && JSON.stringify(i?.collections) !== JSON.stringify(S.collections) ? z() : a(), E();
    }
  }
  y.subscribe(ge), w.addEventListener("input", (e) => {
    const n = e.target.closest('form[data-op="save"]');
    n && (n.dataset.dirty = "true");
  });
  function _(e) {
    M(
      e.name === "TypeError" || e.name === "TimeoutError" ? "Can’t reach profiles. Please retry." : e.message
    );
  }
  async function J(e, n = {}, i = "") {
    if (T) return !1;
    T = !0, M(""), c.setAttribute("aria-busy", "true");
    try {
      return await v(e, n) ? (e === "google" && (I = $ ? "friends" : "profile"), e === "add" && ($ = ""), c.open && z(), M(i), !0) : !1;
    } catch (g) {
      return _(g), !1;
    } finally {
      T = !1, c.removeAttribute("aria-busy");
    }
  }
  async function me() {
    if (!(!C || s?.linked || !l(".google"))) {
      x || (x = new Promise((e, n) => {
        const i = document.createElement("script");
        i.src = "https://accounts.google.com/gsi/client", i.onload = e, i.onerror = n, document.head.append(i);
      }));
      try {
        if (await x, !l(".google")) return;
        const e = [...crypto.getRandomValues(new Uint8Array(24))].map((i) => i.toString(16).padStart(2, "0")).join(""), n = y.epoch();
        window.google.accounts.id.initialize({
          client_id: C,
          nonce: e,
          auto_select: !1,
          callback: ({ credential: i }) => {
            y.epoch() === n && c.open && J(
              "google",
              { credential: i, nonce: e },
              s ? "Google account connected." : "Signed in. Choose your player name."
            );
          }
        }), window.google.accounts.id.renderButton(l(".google"), {
          theme: "outline",
          size: "large",
          shape: "rectangular",
          width: 245,
          text: s ? "continue_with" : "signin_with"
        });
      } catch {
        x = null, M("Google couldn’t load. You can use a private key.");
      }
    }
  }
  const Se = () => s?.linked ? "<p>Google account connected</p>" : '<div class="google"></div>';
  function Ee() {
    const e = s.career, n = xe(e.xp), i = (u) => [u?.friends, u?.bots].reduce((h, P) => [h[0] + (P?.matches || 0), h[1] + (P?.wins || 0)], [0, 0]), g = (u, [h, P], b = "wins") => "<div><strong>" + P + " <small>" + b + "</small></strong><span>" + u + "</span><small>" + h + " played</small></div>";
    return '<div class="stats">' + g("Sears & Seek", [e.night?.matches || 0, e.night?.wins || 0], "escapes") + g("Battle Royale", i(e.royale)) + g("Gun Game", i(e.modes)) + '</div><div class="xp"><b>Level ' + n.level + "</b><span>" + e.xp.toLocaleString() + ' XP total</span></div><progress value="' + n.percent + '" max="100"></progress><form data-op="save"><label>Player name and favorite runner</label><div class="row">' + le(s.name) + '<select aria-label="Favorite runner" name="hero">' + (Ie(s.hero) ? "" : '<option value="keep" selected>Keep saved favorite (paused)</option>') + Je.map(
      (u, h) => Ie(h) ? '<option value="' + h + '" ' + (s.hero === h ? "selected" : "") + ">" + u + "</option>" : ""
    ).join("") + '</select></div><div class="settings"><label><input type="checkbox" name="visible" ' + (s.visible ? "checked" : "") + '> Show online status</label><label><input type="checkbox" name="invites" ' + (s.invites ? "checked" : "") + '> Allow friend invites</label></div><div class="row"><button class="yes">Save changes</button>' + (t.openCareer ? L("career", "View career") : "") + '</div></form><div class="account">' + (C && !s.linked ? "<p>Connect Google to sign in to this profile.</p>" : "") + Se() + L("logout", "Sign out") + "</div>";
  }
  function be() {
    const e = B();
    if (!e)
      return F && A("party").open ? "Choose Create room, then Invite friends." : L("room", Q || F ? "With friends" : "Create a room") + "  Start a room to send invites.";
    const n = t.getParty?.();
    return n && !t.canInvite?.() ? n.members.length >= n.cap ? "Party full. A seat must open before you can invite someone." : "Invite friends when your party is back in the room." : "Invite friends to " + (Ke[n?.mode || e.split(":")[0]] || "your party") + ". Invites last two minutes.";
  }
  function r() {
    return '<div class="tip">' + be() + '</div><form class="row" data-op="add">' + X("other", "Enter friend code", $, 12) + '<button class="yes">Add friend</button></form><div class="list"></div>';
  }
  function f(e) {
    return !!e.sentRoom && e.sentRoom === B() && e.sentExpires > Date.now();
  }
  function a(e = !1) {
    const n = l(".list");
    if (!n || !s || !c.open) return;
    const i = t.getParty?.()?.members.map((b) => b.account) || [], g = B() && (!Q || t.canInvite?.()), u = JSON.stringify([B(), i, be(), R().map((b) => [b, Z(b), f(b)])]);
    if (K === u && !e) return;
    K = u, l(".tip").innerHTML = be();
    const h = d.activeElement?.dataset, P = (b) => Z(b) ? 0 : b.kind === "incoming" ? 1 : b.kind === "friend" ? b.online ? 2 : 3 : b.kind === "sent" ? 4 : 5;
    n.innerHTML = [...R()].sort((b, H) => P(b) - P(H) || b.name.localeCompare(H.name)).map((b) => {
      const H = (Qe, Ze, et = "") => L(Qe, Ze, b.id, et), ie = b.kind === "friend", Re = Z(b), Ye = Re ? ke(b) + " · Until " + new Date(b.expires).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : i.includes(b.id) ? "In your party" : f(b) ? "Invite sent" : ie ? b.online ? "Online" : "Offline" : { incoming: "Friend request", sent: "Request sent", block: "Blocked" }[b.kind];
      let ze = Re ? H("join", "Join now", "yes") + H("dismiss", "Dismiss") : b.kind === "incoming" ? H("accept", "Accept", "yes") + H("remove", "Decline") : b.kind === "sent" ? H("remove", "Cancel") : b.kind === "block" ? H("unblock", "Unblock") : g && !i.includes(b.id) && !f(b) ? H("invite", "Invite", "yes") : "";
      return (ie || b.kind === "incoming") && (ze += '<details><summary aria-label="Manage ' + b.name + '">•••</summary><div>' + (ie ? H("remove", "Remove") : "") + H("block", "Block") + "</div></details>"), "<article>" + te(b.hero) + '<div class="person"><b>' + b.name + '</b><span class="' + (b.online ? "on" : "") + '">' + Ye + "</span></div>" + ze + "</article>";
    }).join("") || '<p class="empty">Copy your code above and send it to a friend. Accept their request here to play together.</p>', h?.act && h.id && l('[data-act="' + h.act + '"][data-id="' + h.id + '"]')?.focus({ preventScroll: !0 });
  }
  function m() {
    const { device: e, account: n } = S.collections, i = bt(e, n), g = i.tapes.length + i.outtakes.length, u = (h, P, b) => '<article><div class="person"><b>' + h + "</b><span>" + e[P].length + " on this device</span></div><strong>" + n[P].length + " / " + b + "</strong></article>";
    return "<h2>Sears &amp; Seek</h2><p>Saved to " + s.name + " across devices</p>" + u("Night tapes", "tapes", 6) + u("Outtakes", "outtakes", 5) + (g ? "<p>Import " + g + " more " + (g === 1 ? "unlock" : "unlocks") + " from this device? On a shared computer, check that these belong to you. Only unlock IDs are copied. No audio or guest XP leaves this device.</p>" + L("import", "Import to " + s.name, "", "yes") : "<p>All unlocks on this device are in your account. New ones are saved when you finish a night.</p>");
  }
  function k() {
    return S.status === "restoring" ? '<p role="status">Restoring your profile…</p>' + L("guest", "Continue as guest") : S.status === "offline" ? '<p>Your account is offline. Your saved progress is safe.</p><div class="row">' + L("retry", "Retry", "", "yes") + L("guest", "Continue as guest") + "</div>" : "";
  }
  function E() {
    const e = l(".pending");
    if (!e) return;
    const n = S.pending.find((g) => g.status === "failed"), i = S.pending.length ? n ? "<span>Match XP is waiting to sync.</span>" + L("retry-match", "Retry save", "", "yes") : "<span>Saving match XP…</span>" : "";
    e.innerHTML !== i && (e.innerHTML = i);
  }
  function z() {
    if (M(""), l("h1").textContent = s ? s.name : "Profile & friends", j) {
      w.innerHTML = "<h2>Save your private sign-in key</h2><p>Use this key to sign in on another device. Anyone with it can open your profile. This is the only time it’s shown.</p><code>" + j + '</code><div class="row">' + L("key", "Copy private key") + L("saved", "I saved it", "", "yes") + "</div>";
      return;
    }
    if (k()) {
      w.innerHTML = k();
      return;
    }
    if (!s) {
      w.innerHTML = (S.status === "expired" ? '<p role="status">Your session expired. Sign in again or continue as a guest.</p>' + L("guest", "Continue as guest") : "") + (y.suspended() ? L("retry", "Retry saved sign-in") : "") + "<p>Keep your level, unlocks and friends across all three games. Guest progress stays on this device.</p>" + Se() + '<form data-op="create"><label>Create a profile with a private key</label><div class="row">' + le() + '<button class="yes">Create profile</button></div><small>2–12 letters, numbers, underscores or dashes</small></form><form data-op="login"><label>Already have a key?</label><div class="row"><input name="recovery" type="password" placeholder="Private sign-in key" aria-label="Private sign-in key" required autocomplete="off" maxlength="64"><button>Sign in</button></div></form>', me();
      return;
    }
    w.innerHTML = "<section>" + te(s.hero) + '<div class="person"><small>Friend code</small><b id="myCode">' + s.id + "</b></div>" + L("copy", "Copy code") + L("link", "Copy link") + "</section><nav>" + L("friends", "Friends", "", I === "friends" ? "active" : "") + L("profile", "My profile", "", I === "profile" ? "active" : "") + L("collection", "Night library", "", I === "collection" ? "active" : "") + '</nav><div class="pending" role="status"></div>' + (I === "profile" ? Ee() : I === "collection" ? m() : r()), E(), me(), a(!0);
  }
  function U(e = "friends") {
    I = e, p.hidden = !0, z(), c.open || c.showModal(), a(!0), y.hasSession() && !T && v("get").then(() => {
      !l("#myCode") && s && !j && z();
    }).catch(_), !C && (I === "profile" || !s) && fetch(Be + "/config").then((n) => n.json()).then((n) => {
      C = n.clientId, C && c.open && (s && I === "profile" && !s.linked && l(".google") && l(".google").setAttribute("aria-label", "Connect your Google account"), me());
    }).catch(() => {
    });
  }
  c.addEventListener("cancel", (e) => {
    (j || T) && e.preventDefault();
  }), c.addEventListener("close", () => {
    c.open || (w.replaceChildren(), M(""));
  });
  for (const e of ["keydown", "keyup", "keypress", "mousedown", "pointerdown", "wheel"])
    c.addEventListener(e, (n) => n.stopPropagation());
  c.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = new FormData(e.target), i = e.target.dataset.op;
    i === "login" && J(i, { recovery: n.get("recovery").trim().toLowerCase() }), i === "create" && J(i, {
      name: n.get("handle").trim(),
      hero: Ae(t.runner?.() ?? N?.runner?.() ?? 0)
    }), i === "add" && J(i, { other: n.get("other").toUpperCase().replace(/[\s-]/g, "") }, "Request sent."), i === "save" && J(
      i,
      {
        name: n.get("handle").trim(),
        hero: n.get("hero") === "keep" ? s.hero : Number(n.get("hero")),
        visible: n.has("visible"),
        invites: n.has("invites")
      },
      "Changes saved."
    );
  }), c.addEventListener("click", async (e) => {
    e.stopPropagation();
    const n = e.target.closest("button[data-act]");
    if (!n || T) return;
    const { act: i, id: g } = n.dataset;
    if (i === "close") {
      j ? M("Save your sign-in key before closing.") : c.close();
      return;
    }
    if (i === "saved") {
      j = "", z();
      return;
    }
    if (i === "profile" || i === "friends" || i === "collection") {
      U(i), l(".active")?.focus({ preventScroll: !0 });
      return;
    }
    if (["copy", "key", "link"].includes(i)) {
      try {
        const u = Q ? location.pathname : "/";
        await navigator.clipboard.writeText(
          i === "key" ? j : i === "link" ? location.origin + u + "?friend=" + s.id : s.id
        ), M(
          i === "key" ? "Private key copied. Store it somewhere safe." : i === "link" ? "Friend link copied." : "Friend code copied."
        );
      } catch {
        M("Select the code and copy it manually.");
      }
      return;
    }
    if (i === "retry") {
      y.retry().catch(_);
      return;
    }
    if (i === "retry-match") {
      const u = S.pending.find((h) => h.status === "failed");
      u && y.retry(u.id).catch(_);
      return;
    }
    if (i === "guest") {
      y.continueAsGuest(), c.close();
      return;
    }
    if (i === "career") {
      c.close(), t.openCareer?.();
      return;
    }
    if (i === "import") {
      n.dataset.confirm ? await J("collection", { collection: S.collections.device }, "Unlocks saved to your account.") : (n.dataset.confirm = "1", n.textContent = "Confirm import", M("Save these unlocks to " + s.name + " (" + s.id + ")?"));
      return;
    }
    if (i === "room") {
      c.close(), Q ? t.openParty?.() : F ? A("friends").click() : A("invite").click();
      return;
    }
    if (i === "join") {
      const u = R().find((h) => h.id === g);
      if (!Q && B() && n.textContent !== "Leave & join") {
        n.textContent = "Leave & join", M("This will leave your current room. Click again to switch.");
        return;
      }
      u && ue(u).catch((h) => {
        c.open || U(), _(h);
      });
      return;
    }
    if (["remove", "block"].includes(i) && R().find((u) => u.id === g)?.kind === "friend" && !n.dataset.confirm) {
      n.dataset.confirm = "1", n.textContent = "Confirm";
      return;
    }
    if (i === "invite") {
      try {
        await pe(g, B(), t.getParty?.()?.mode) && M("Invite sent. They have two minutes to join.");
      } catch (u) {
        _(u);
      }
      return;
    }
    if (i === "dismiss") {
      const u = R().find((h) => h.id === g);
      u && await J(i, W(u), "Invite dismissed.");
      return;
    }
    await J(i, { other: g }, i === "accept" ? "Friend added." : "");
  });
  const se = () => {
    y.hasSession() && !T && !document.hidden && v("get").catch((e) => {
      c.open && _(e);
    });
  };
  let ne = Date.now();
  setInterval(() => {
    const e = F && A("party")?.dataset.invite || t.getParty?.() || c.open && I === "friends";
    Date.now() - ne >= (e ? 2500 : 9700) && (ne = Date.now(), se()), c.open && a();
  }, 1250), document.addEventListener("visibilitychange", se);
  const oe = /* @__PURE__ */ new Set();
  async function pe(e, n, i) {
    if (!s) throw Error("Sign in to invite friends.");
    const g = R().find((h) => h.id === e), u = /^[A-HJ-NP-Z2-9]{8}$/.test(n) ? "party:" + n : n;
    if (g?.kind !== "friend") throw Error("Add this player as a friend first.");
    if (!u || Q && (u !== B() || !t.canInvite?.()))
      throw Error("Open a room with an available seat.");
    if (t.getParty?.()?.members.some((h) => h.account === e)) throw Error("Already in your party.");
    if (oe.has(e) || u === g.sentRoom && g.sentExpires > Date.now())
      throw Error("Invite already sent.");
    oe.add(e);
    try {
      return !!await v("invite", { other: e, room: u, mode: i });
    } finally {
      oe.delete(e);
    }
  }
  let ee;
  const Y = {
    open: U,
    close() {
      return j || T ? !1 : (c.open && c.close(), !0);
    },
    ready: V,
    name: G,
    hasSession: y.hasSession,
    snapshot: y.snapshot,
    subscribe: y.subscribe,
    configure(e) {
      Object.assign(t, e), a();
    },
    continueAsGuest: y.continueAsGuest,
    retry: y.retry,
    setKnife: (e) => y.cosmetic("knife", { knife: e }),
    openChest: (e) => y.cosmetic("openChest", { index: e }),
    equip: (e) => y.cosmetic("equip", { badge: e }),
    invite: pe,
    async joinInvite(e) {
      const n = R().find((i) => i.id === e);
      if (!n) throw Error("Invite unavailable.");
      return ue(n);
    },
    async dismissInvite(e) {
      const n = R().find((i) => i.id === e);
      return !n || !Z(n) ? !1 : !!await v("dismiss", W(n));
    },
    roomUser: () => s?.id,
    relation: (e) => e === s?.id ? "self" : R().find((n) => n.id === e)?.kind,
    async roomFriend(e) {
      const n = R().find((i) => i.id === e)?.kind;
      if (!(n && n !== "incoming")) {
        if (T) throw Error("Please finish your profile change first.");
        T = !0;
        try {
          await v(n === "incoming" ? "accept" : "add", { other: e });
        } catch (i) {
          throw await v("get").catch(() => {
          }), i;
        } finally {
          T = !1;
        }
      }
    },
    async roomTicket() {
      if (s)
        return await v("roomTicket") || void 0;
    },
    connectGame() {
      const e = y.bindGame(), n = (i) => async (...g) => e.current() ? i(...g) : !1;
      return {
        ...e,
        name: G,
        ready: V,
        open: U,
        hasSession: y.hasSession,
        roomUser: Y.roomUser,
        roomTicket: n(Y.roomTicket),
        roomFriend: n(Y.roomFriend),
        relation: Y.relation,
        snapshot: y.snapshot,
        subscribe: y.subscribe,
        setKnife: n(Y.setKnife),
        openChest: n(Y.openChest),
        equip: n(Y.equip)
      };
    },
    startNight() {
      ee = y.bindGame(), c.open && !j && c.close();
    },
    earnNightUnlock(e, n) {
      (ee ??= y.bindGame()).earnNightUnlock(e, n);
    },
    record: (e) => y.record("record", e),
    recordNight(e) {
      const n = ee || y.bindGame();
      return ee = null, n.recordNight(e);
    },
    lobby(e) {
      e && fe(), A("direct17") && (A("direct17").hidden = !e || !s);
    },
    town(e) {
      const n = document.createElement("button");
      return n.id = "direct17", n.className = "edge", n.hidden = !0, n.textContent = "Invite friends", n.onclick = () => U(), n.style.cssText = "width:100%;margin-top:7px;padding-block:6px", A("actions").after(n), N = e, A("social").onclick = () => U(), re(), {
        session: () => {
        },
        profile: G,
        accountId: () => s?.id,
        career: () => s && structuredClone(s.career),
        setKnife: (i) => J("knife", { knife: i }),
        openChest: (i) => J("openChest", { index: i }),
        equip: (i) => J("equip", { badge: i })
      };
    },
    join(e, n, i) {
      try {
        if (new URLSearchParams(location.search).get("join") === "1" && sessionStorage.getItem("efd:join17") === "#room=" + e) {
          sessionStorage.removeItem("efd:join17"), V.then(() => n(e));
          return;
        }
      } catch {
      }
      i(e);
    }
  };
  if (F) {
    const e = document.createElement("button");
    e.id = "nightProfile", e.setAttribute("aria-label", "Friends and profile"), e.onclick = () => U(), A("mute").before(e), re();
  }
  const Pe = F ? A("menu") : document.body;
  new MutationObserver(() => {
    s && re();
  }).observe(Pe, { attributes: !0, attributeFilter: [F ? "hidden" : "data-view"] }), F && new MutationObserver(fe).observe(A("party"), {
    attributes: !0,
    attributeFilter: ["data-invite"]
  });
  const ae = new URLSearchParams(location.search);
  return $ && !Xe && !["join", "room", "party"].some((e) => ae.has(e)) && !location.hash && V.then(() => U()), Y;
}
const We = Xe && window.frameElement ? window.parent.danville17 : null;
window.danville17 = We?.connectGame ? xt(We) : kt();
