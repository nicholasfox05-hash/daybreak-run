const et = Object.freeze([1, 3, 5, 7]), Ce = (t) => Number.isInteger(t) && t >= 0 && !et.includes(t), Ee = (t) => Ce(t) ? t : 0, oe = () => ({ matches: 0, wins: 0, kills: 0, outs: 0, powers: 0, best: 0, xp: 0 });
function Re() {
  return {
    xp: 0,
    badge: 0,
    modes: { friends: oe(), bots: oe() },
    runners: {},
    daily: null,
    history: []
  };
}
function Ie(t, o = !1) {
  let d = o ? 100 : 140, p = 1;
  const c = o ? 50 : 30, a = o ? 10 : 300;
  for (; t >= d && p < a; )
    t -= d, d = o ? d + c : Math.min(d + c, 1610), p++;
  const w = p === a;
  return { level: p, need: d, current: w ? d : t, max: w, percent: w ? 100 : Math.floor(100 * t / d) };
}
const Pe = [
  { name: "Sunrise", color: "#ff844d", level: 1, shape: 0 },
  { name: "Pacific", color: "#56e5fa", level: 2, shape: 1 },
  { name: "Afterglow", color: "#fd7fb6", level: 4, shape: 2 },
  { name: "High voltage", color: "#ebee59", level: 7, shape: 3 },
  { name: "Night shift", color: "#b69aff", level: 12, shape: 1 },
  { name: "Gold rush", color: "#ffc743", level: 20, shape: 2 },
  { name: "Evergreen", color: "#56ffc3", level: 35, shape: 0 },
  { name: "Summit", color: "#f1fbff", level: 50, shape: 3 }
];
function tt(t, o) {
  if (!Number.isInteger(t) || t < 0) return null;
  if (Pe[t]) return Pe[t];
  const d = t - Pe.length, p = Ce(d) && o[d];
  return p ? { hero: d, name: p.name + " ace", color: p.color, shape: 4 } : null;
}
function nt(t, o) {
  return !!o && (o.level ? Ie(t.xp).level >= o.level : Ie(t.runners[o.hero]?.xp || 0, !0).level >= 3);
}
const ot = [
  ["Clock in", "matches", 1, 35],
  ["Hat trick", "kills", 3, 40],
  ["Power play", "powers", 2, 40],
  ["Double shift", "matches", 2, 60],
  ["Clean sweep", "wins", 1, 75],
  ["On a roll", "kills", 10, 65],
  ["Overtime", "matches", 3, 75],
  ["Encore", "powers", 4, 60],
  ["Rising star", "kills", 6, 50]
], Je = (t) => Math.floor(t / 864e5);
function it(t, o = Date.now()) {
  const d = Je(o), p = t.daily?.day === d ? t.daily : {};
  return Array.from({ length: 3 }, (c, a) => {
    const [w, C, s, k] = ot[(d + a * 2) % 3 * 3 + a], v = { matches: "matches", kills: "eliminations", wins: "wins", powers: "abilities used" }[C];
    return {
      name: w,
      key: C,
      goal: s,
      reward: k,
      label: s === 1 ? v.replace(/matches/, "match").replace(/wins/, "win") : v,
      value: Math.min(s, p[C] || 0)
    };
  });
}
function rt(t, o) {
  const d = t.history.find((m) => m.id === o.id);
  if (d) return d;
  const p = t.xp, c = Je(o.at), a = it(t, o.at), w = t.runners[o.hero] ??= oe(), C = w.xp, s = t.daily?.day === c ? t.daily : t.daily = { day: c, ...oe() }, k = Number(o.won), v = o.mode === "friends" ? 60 : 30, G = Math.min(o.kills, 25) * (o.mode === "friends" ? 8 : 4), L = k * (o.mode === "friends" ? 70 : 35), S = o.place ? t.royale ??= { friends: oe(), bots: oe() } : t.modes;
  for (const m of [s, w, S[o.mode]])
    m.matches++, m.wins += k, m.kills += o.kills, m.powers += o.powers, m.outs += o.outs, m.best = Math.max(m.best, o.score);
  const j = a.filter((m) => m.value < m.goal && s[m.key] >= m.goal), q = j.reduce((m, K) => m + K.reward, 0), I = v + G + L, B = I + q;
  w.xp += I, t.xp += B, S[o.mode].xp += B;
  const x = {
    ...o,
    before: p,
    startMastery: C,
    base: v,
    action: G,
    victory: L,
    bonus: q,
    mastery: I,
    xp: B,
    completed: j.map((m) => m.name)
  };
  return t.history = [x, ...t.history].slice(0, 10), x;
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
], He = at.map(([t, o, d, p, c], a) => ({
  id: a,
  name: t,
  rank: o,
  base: "#" + d,
  glint: "#" + p,
  form: c
}));
function ct(t, o, d) {
  return Number.isInteger(t) && !!He[t] && (t === 0 || (t === 1 ? !1 : !!o.chests?.slice(0, o.opened || 0).includes(t)));
}
function lt(t, o) {
  return !Number.isInteger(o) || o < 0 || !t.chests?.[o] || o > (t.opened || 0) ? !1 : (t.opened = Math.max(t.opened || 0, o + 1), !0);
}
function Ke(t, o = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) {
  const d = Math.floor(Ie(t.xp).level / 10);
  if (!d) return !1;
  const p = t.chests ??= [];
  if (p.length >= d) return !1;
  const c = He.slice(2).filter((w) => !p.includes(w.id)), a = (w) => [0, 0, 8, 5, 3, 1][w.rank] || 10;
  for (; p.length < d && c.length; ) {
    let w = o() * c.reduce((s, k) => s + a(k), 0);
    const C = c.findIndex((s) => (w -= a(s)) < 0);
    p.push(c.splice(C, 1)[0].id);
  }
  return !0;
}
const ke = /* @__PURE__ */ new Map(), We = {
  getItem(t) {
    if (ke.has(t)) return ke.get(t);
    try {
      return localStorage.getItem(t);
    } catch {
      return null;
    }
  },
  setItem(t, o) {
    try {
      localStorage.setItem(t, o), ke.delete(t);
    } catch {
      ke.set(t, String(o));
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
  return We.getItem("seek17-take-" + t) === "yes" || !!globalThis.danville17?.hasNightUnlock?.("outtakes", t);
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
    const t = JSON.parse(We.getItem(pt));
    if (t && typeof t == "object" && !Array.isArray(t)) return t;
  } catch {
  }
  return ht;
}
function mt(t) {
  return !!gt()[t] || !!globalThis.danville17?.hasNightUnlock?.("tapes", t);
}
const Ge = (t) => t.map(([o]) => o), je = { tapes: Ge(ut), outtakes: Ge(dt) }, me = () => ({ tapes: [], outtakes: [] });
function Ae() {
  return {
    tapes: je.tapes.filter(mt),
    outtakes: je.outtakes.filter(ft)
  };
}
function bt(t, o) {
  return {
    tapes: t.tapes.filter((d) => !o.tapes.includes(d)),
    outtakes: t.outtakes.filter((d) => !o.outtakes.includes(d))
  };
}
function yt(t, o) {
  if (!o || Object.keys(o).length !== 2) return null;
  const d = me();
  for (const [p, c] of Object.entries(je)) {
    const a = o[p];
    if (!Array.isArray(a) || a.length > 32 || a.some((w) => !c.includes(w))) return null;
    d[p] = c.filter((w) => t?.[p]?.includes(w) || a.includes(w));
  }
  return d;
}
function vt(t, o) {
  const d = t.night ??= { matches: 0, wins: 0, saves: 0, best: 0, xp: 0 }, p = 30 + (o.won ? 65 : 0) + Math.min(25, o.saves * 5), c = t.xp;
  return d.matches++, d.wins += Number(o.won), d.saves += o.saves, d.best = Math.max(d.best, o.points), d.xp += p, t.xp += p, { ...o, before: c, xp: p };
}
const ne = "efd:session:17", Le = "daybreak-guest-career-11", $ = (t) => !!t.room && t.expires > Date.now(), Ne = ["record", "night"], be = (t) => {
  try {
    return localStorage.getItem(t);
  } catch {
    return null;
  }
}, Se = (t, o) => {
  try {
    return o ? localStorage.setItem(t, o) : localStorage.removeItem(t), !0;
  } catch {
    return !1;
  }
}, Te = (t) => Se(Le, JSON.stringify(t));
function ze() {
  try {
    const t = be(Le), o = JSON.parse(t ?? be("daybreak-guest-career-10")), d = (c) => Number.isSafeInteger(c) && c >= 0, p = (c) => c && Object.keys(oe()).every((a) => d(c[a]));
    return !o || !d(o.xp) || !d(o.badge) || !p(o.modes?.friends) || !p(o.modes?.bots) || o.royale && (!p(o.royale.friends) || !p(o.royale.bots)) || o.daily && !p(o.daily) || !o.runners || !Object.values(o.runners).every(p) || !Array.isArray(o.history) || o.history.length > 10 || o.history.some(
      (c) => !c || !d(c.hero) || c.hero >= 10 || !d(c.xp) || !d(c.site) || !d(c.score) || !["bots", "friends"].includes(c.mode) || c.place != null && (!d(c.place) || !c.place || c.place > 50)
    ) ? Re() : ((Ke(o) || !t) && Te(o), o);
  } catch {
    return Re();
  }
}
function wt(t, o, d, p) {
  const c = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Set();
  let C = be(ne) || "", s = !1, k = C ? "restoring" : "guest", v = null, G = ze(), L = null, S = 0, j = 0, q = Promise.resolve(), I, B = Ae(), x, m = "";
  function K() {
    const r = v?.contacts ?? [];
    return structuredClone({
      status: k,
      profile: v,
      career: v?.career ?? G,
      contacts: r,
      reward: L,
      notifications: r.filter((f) => $(f) || f.kind === "incoming"),
      collections: { device: B, account: v ? v.career.collection || me() : null },
      pending: [...a].map(([f, l]) => ({ id: f, status: l.status }))
    });
  }
  function T() {
    clearTimeout(x);
    const r = v?.contacts.flatMap((l) => [l.expires, l.sentExpires]).filter((l) => l > Date.now());
    r?.length && (x = setTimeout(T, Math.max(1, Math.min(...r) - Date.now() + 1)));
    const f = K();
    for (const l of c)
      try {
        l(f);
      } catch (h) {
        console.error("Profile listener failed", h);
      }
  }
  function ye(r) {
    return c.add(r), r(K()), () => c.delete(r);
  }
  function M(r, f) {
    S++, j++, q = Promise.resolve(), I = null, C = r, k = f, s = !1, v = L = null, m = "", a.clear(), w.clear(), p(), T();
  }
  function ie() {
    if (m)
      try {
        a.size ? sessionStorage.setItem(
          m,
          JSON.stringify([...a.values()].map(({ op: r, fields: f }) => ({ op: r, fields: f })))
        ) : sessionStorage.removeItem(m);
      } catch {
      }
  }
  async function O(r) {
    if (!(m || !C))
      try {
        const f = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("efd:retry:" + C));
        if (S !== r || m) return;
        m = "efd:pending:18:" + Array.from(new Uint8Array(f), (l) => l.toString(16).padStart(2, "0")).join("");
        for (const { op: l, fields: h } of JSON.parse(sessionStorage.getItem(m) || "[]"))
          Ne.includes(l) && h?.result?.id && !a.has(h.result.id) && a.set(h.result.id, { op: l, fields: h, status: "failed" });
      } catch {
      }
  }
  async function re(r, f, l, h) {
    if (l !== S) return !1;
    const A = () => l === S && (r !== "get" || h === j);
    let N;
    try {
      const ee = await fetch(t + "/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, op: r, session: C, lobbyVersion: 18 }),
        signal: AbortSignal.timeout(r === "roomTicket" ? 4500 : 1e4),
        keepalive: Ne.includes(r) || r === "logout" || r === "dismiss"
      });
      if (N = await ee.json(), !ee.ok || !N || !N.error && !["roomTicket", "logout"].includes(r) && (!N.id || !N.career || !Array.isArray(N.contacts)))
        throw Error("Profile unavailable.");
    } catch {
      if (!A()) return !1;
      throw C && k !== "offline" && (k = "offline", T()), Error("Can’t reach profiles. Please retry.");
    }
    if (!A()) return !1;
    if (N.error)
      throw N.error === "Sign in again." ? (Se(ne, ""), M("", "expired")) : k === "restoring" && (k = "offline", T()), Error(N.error);
    if (r === "roomTicket") return N.ticket;
    if (r === "logout")
      return Se(ne, ""), M("", "guest"), window.google?.accounts?.id.disableAutoSelect(), !0;
    const { session: H, recovery: Y, receipt: ce, ...X } = N;
    H && (C = H, s = !1, S++, j++, m = "", (!v || v.id !== X.id) && (L = null, w.clear(), a.clear()), Se(ne, H));
    const _ = S;
    if (m || await O(_), _ !== S || !H && !A()) return !1;
    Y && d(Y);
    const he = k !== "signedIn" || JSON.stringify(v) !== JSON.stringify(X);
    return v = X, k = "signedIn", he && !Ne.includes(r) && T(), ce || !0;
  }
  function W(r, f = {}) {
    const l = S;
    if (r === "roomTicket") return re(r, f, l);
    if (r === "get") {
      if (!C) return Promise.resolve(!1);
      if (I) return I;
      const A = j, N = q.then(() => A === j && re(r, f, l, A));
      I = N;
      const H = () => {
        I === N && (I = null);
      };
      return N.then(H, H), N;
    }
    j++, I = null;
    const h = q.then(() => re(r, f, l));
    return q = h.catch(() => {
    }), h;
  }
  function fe(r, f) {
    w.has(r) || (w.add(r), L = { id: r, ...f }, T(), window.dispatchEvent(new CustomEvent("danville:reward", { detail: structuredClone(L) })));
  }
  async function R(r, f = !1) {
    const l = a.get(r);
    if (!l || l.status === "saving" || !v) return !1;
    l.status = "saving", ie(), T();
    try {
      const h = await W(l.op, l.fields);
      if (a.get(r) !== l || !h) return !1;
      const A = h.id === r ? h : v.career.history.find((N) => N.id === r);
      if (!A) throw Error("Waiting for the match receipt.");
      return a.delete(r), ie(), fe(r, { row: A, career: v.career, local: !1, saved: !0 }), !0;
    } catch (h) {
      if (a.get(r) !== l) return !1;
      throw l.status = "failed", T(), f && setTimeout(() => {
        a.get(r) === l && l.status === "failed" && R(r).catch(() => {
        });
      }, 3500), h;
    }
  }
  function se(r, f, l) {
    if (!f?.id || !v && C) return;
    const h = r === "night", { id: A, hero: N, site: H, mode: Y, place: ce, kills: X, outs: _, score: he, powers: ee, points: we, saves: te } = f;
    if (w.has(A) || a.has(A)) return;
    const D = {
      id: A,
      hero: N,
      at: f.at || Date.now(),
      won: f.won === !0,
      ...h ? { points: we || 0, saves: te || 0 } : { site: H, mode: Y, ...ce ? { place: ce } : {}, kills: X, outs: _, score: he, powers: ee }
    };
    h && (B = Ae());
    const U = structuredClone(v?.career ?? G);
    if (!v && (U.history.some((de) => de.id === A) || U.nightIds?.includes(A))) return;
    const ge = h ? vt(U, D) : rt(U, D);
    if (v) {
      const de = { result: D, ...l ? { collection: l } : {} };
      return a.set(A, { op: r, fields: de, status: "pending" }), R(A, !0).catch(() => {
      }), { row: ge, career: U, local: !1, saved: !1 };
    }
    h && (U.nightIds = [A, ...U.nightIds ?? []].slice(0, 100)), Ke(U), G = U;
    const le = { row: ge, career: U, local: !0, saved: Te(G) };
    return fe(A, le), structuredClone(le);
  }
  function J() {
    const r = S;
    let f = me();
    return {
      record: (l) => r === S ? se("record", l) : void 0,
      hasNightUnlock: (l, h) => r === S && !!v?.career.collection?.[l]?.includes(h),
      earnNightUnlock(l, h) {
        r !== S || !v || !Object.hasOwn(f, l) || (f = yt(f, { ...me(), [l]: [h] }) || f);
      },
      recordNight(l) {
        if (r !== S) return;
        const h = f;
        return f = me(), se("night", l, h);
      }
    };
  }
  async function ae(r, f) {
    if (v) return !!await W(r, f);
    if (C) throw Error("Wait for your profile or continue as a guest.");
    const l = structuredClone(G);
    if (r === "knife" && ct(f.knife, l)) l.knife = f.knife;
    else if (r === "equip" && nt(
      l,
      tt(
        f.badge,
        o.map((h) => ({ name: h }))
      )
    ))
      l.badge = f.badge;
    else if (r !== "openChest" || !lt(l, f.index))
      throw Error("That reward is unavailable.");
    if (!Te(l)) throw Error("Couldn’t save changes on this device.");
    return G = l, T(), !0;
  }
  function ue(r) {
    return r ? R(r) : (s && M(be(ne) || "", "restoring"), C ? (v || (k = "restoring", T()), W("get")) : (k = "guest", T(), Promise.resolve(!1)));
  }
  function pe() {
    if (k !== "offline" && k !== "restoring" && k !== "expired") return;
    const r = !!C;
    M("", "guest"), s = r;
  }
  window.addEventListener("storage", (r) => {
    if (r.key === ne || r.key === null) {
      const f = be(ne) || "";
      M(f, f ? "restoring" : "guest"), f && W("get").catch(() => {
      });
    }
    (r.key === Le || r.key === null) && (G = ze(), v || T()), (r.key === null || r.key === "seek17-night-scenes" || r.key.startsWith("seek17-take-")) && (B = Ae(), T());
  }), window.addEventListener("online", () => {
    C && k === "offline" && W("get").catch(() => {
    });
  });
  const ve = C ? W("get").catch(() => !1) : Promise.resolve(!0);
  return {
    snapshot: K,
    subscribe: ye,
    request: W,
    ready: ve,
    retry: ue,
    continueAsGuest: pe,
    bindGame: J,
    cosmetic: ae,
    record: se,
    hasSession: () => !!C,
    suspended: () => s,
    epoch: () => S
  };
}
const De = "https://danville-people-17.nicholasfox05.workers.dev".replace(/\/$/, ""), Ue = [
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
], Fe = [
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
], qe = { seek: "Sears & Seek", gun: "Gun Game", royale: "Battle Royale" }, P = (t) => document.getElementById(t), z = !!P("menu") && !!P("party"), V = !!P("app18"), _e = new URLSearchParams(location.search).get("v18") === "1";
function xt(t) {
  const o = t.connectGame();
  let d;
  const p = o.subscribe(() => {
    d?.onProfile?.(), z && window.dispatchEvent(new Event("seek-social"));
  });
  return window.addEventListener("pagehide", p, { once: !0 }), {
    ...o,
    startNight() {
    },
    lobby() {
    },
    town(c) {
      return d = c, {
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
    join(c, a, w) {
      w(c);
    }
  };
}
function kt() {
  const t = {}, o = document.createElement("div");
  o.id = "people17", document.body.append(o);
  const d = o.attachShadow({ mode: "open" });
  d.innerHTML = "<style>" + st + '</style><dialog aria-labelledby="heading"><header><div><small>ESCAPE FROM DANVILLE</small><h1 id="heading">Players</h1></div><button type="button" aria-label="Close" data-act="close">×</button></header><main></main><output role="status"></output><a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></dialog>';
  const p = document.createElement("button");
  p.id = "alert17", p.hidden = !0, p.onclick = () => D(), d.append(p);
  const c = (e) => d.querySelector(e), a = c("dialog"), w = c("main"), C = c("output");
  let s, k, v = "", G, L, S = "friends", j = !1, q = "", I, B = !1;
  const x = wt(
    De,
    Ue,
    (e) => {
      L = e;
    },
    () => {
      L = "", T = "", q = "";
    }
  ), { request: m, ready: K } = x;
  let T = new URLSearchParams(location.search).get("friend")?.toUpperCase();
  /^[A-F0-9]{10}$/.test(T) || (T = "");
  let ye;
  const M = (e) => {
    clearTimeout(ye), C.textContent = e, e && (ye = setTimeout(() => C.textContent = "", 6500));
  }, ie = () => s?.name, O = (e, n, i = "", y = "") => '<button type="button" data-act="' + e + '" data-id="' + i + '" class="' + y + '">' + n + "</button>", re = (e) => '<img alt="" src="' + (V ? "/preview-16/" : "./") + (Fe[Ee(e)] || Fe[0]) + '-small.webp">', W = (e, n, i = "", y = 12) => '<input autocomplete="off" name="' + e + '" aria-label="' + n + '" placeholder="' + n + '" required maxlength="' + y + '" value="' + i + '">', fe = (e = "") => W("handle", "Player name", e), R = () => s?.contacts || [], se = (e) => qe[e.inviteMode || e.room.split(":")[0]] || "Danville party", J = () => {
    if (V) return t.getParty?.()?.inviteCode || "";
    if (z) {
      const u = P("party").dataset.invite;
      return u ? "seek:" + u : "";
    }
    const e = k?.getRoom()?.code;
    if (!e) return "";
    const n = k.url(e), i = new URL(n), y = i.searchParams.get("town") || "local";
    return [i.searchParams.get("mode") === "gun" ? "gun" : "royale", y, e].join(":");
  }, ae = (e) => ({ other: e.id, room: e.room, expires: e.expires }), ue = "efd:pendingInvite:18";
  function pe() {
    if (!(!s || V || !J()))
      try {
        const e = JSON.parse(sessionStorage.getItem(ue));
        if (e?.owner !== s.id || e.room !== J()) return;
        sessionStorage.removeItem(ue), m("dismiss", ae(e)).catch(() => {
        });
      } catch {
      }
  }
  async function ve(e) {
    if (B) return !1;
    if (!$(e)) throw Error("That invite expired. Ask for another.");
    const [n, i, y] = e.room.split(":"), u = n === "party" ? t.joinParty : t.joinLegacy;
    if (u) {
      const E = x.epoch();
      B = !0;
      try {
        if (M("Checking the invitation…"), !await m("get") || x.epoch() !== E) return !1;
        if (!R().some(
          (Z) => Z.id === e.id && Z.room === e.room && Z.expires === e.expires && $(Z)
        ))
          throw Error("That invitation is no longer available.");
        return a.close(), !await u(n === "party" ? i : e.room, e) || x.epoch() !== E ? !1 : (await m("dismiss", ae(e)), !0);
      } finally {
        B = !1;
      }
    }
    if (n === "party") throw Error("Open the new lobby to join this party.");
    const g = new URL(n === "seek" ? "/seek/" : "/", location.origin);
    n !== "seek" && (g.searchParams.set("mode", n), i !== "local" && g.searchParams.set("town", i), g.searchParams.set("server", "hosted")), g.hash = "room=" + (y || i), g.searchParams.set("join", "1");
    try {
      sessionStorage.setItem("efd:join17", g.hash);
    } catch {
    }
    try {
      sessionStorage.setItem(
        ue,
        JSON.stringify({ owner: s.id, id: e.id, room: e.room, expires: e.expires })
      );
    } catch {
    }
    return location.assign(g.href), !1;
  }
  function r() {
    if (V) return;
    pe(), z && window.dispatchEvent(new Event("seek-social"));
    const e = R().filter((E) => $(E) || E.kind === "incoming"), n = e.length, i = c("#alert17"), y = z ? !P("menu").hidden : document.body.dataset.view === "lobby";
    if (n && y && !a.open && !P("party")?.open && (!P("overlay") || P("overlay").hidden)) {
      const E = e.find($) || e[0];
      i.textContent = $(E) ? E.name + " invited you to " + se(E) + "   ›" : E.name + " sent you a friend request   ›", i.hidden = !1;
    } else i.hidden = !0;
    const u = s ? s.name : "Profile & friends", g = P(z ? "nightProfile" : "social");
    if (g)
      if (g.hidden = !1, g.title = u + " · Friends" + (n ? " (" + n + " new)" : ""), z) {
        g.textContent = (s ? u + " · Friends" : u) + (n ? "  • " + n : "");
        const E = P("invite17");
        E && ((E.querySelector("span") || E).textContent = n ? "Friends (" + n + ")" : s ? "Invite friends" : "Sign in");
      } else
        P("socialName").textContent = s ? u : "Friends", P("friendCount").hidden = !n, P("friendCount").textContent = n || "";
  }
  function f(e) {
    const n = s, i = I;
    I = e, s = I.profile;
    const y = s && !n, u = y || n?.id !== s?.id || s?.name !== n?.name || s?.hero !== n?.hero || JSON.stringify(s?.career) !== JSON.stringify(n?.career);
    if (y && k?.canPlay?.() && !k.getRoom?.() && k.choose(Ee(s.hero)), r(), u && k?.onProfile?.(), a.open) {
      const g = u || n?.visible !== s?.visible || n?.invites !== s?.invites || n?.linked !== s?.linked;
      n?.id !== s?.id || i?.status !== I.status || S === "profile" && g && !c('form[data-op="save"][data-dirty]') || S === "collection" && JSON.stringify(i?.collections) !== JSON.stringify(I.collections) ? te() : _(), we();
    }
  }
  x.subscribe(f), w.addEventListener("input", (e) => {
    const n = e.target.closest('form[data-op="save"]');
    n && (n.dataset.dirty = "true");
  });
  function l(e) {
    M(
      e.name === "TypeError" || e.name === "TimeoutError" ? "Can’t reach profiles. Please retry." : e.message
    );
  }
  async function h(e, n = {}, i = "") {
    if (j) return !1;
    j = !0, M(""), a.setAttribute("aria-busy", "true");
    try {
      return await m(e, n) ? (e === "google" && (S = T ? "friends" : "profile"), e === "add" && (T = ""), a.open && te(), M(i), !0) : !1;
    } catch (y) {
      return l(y), !1;
    } finally {
      j = !1, a.removeAttribute("aria-busy");
    }
  }
  async function A() {
    if (!(!v || s?.linked || !c(".google"))) {
      G || (G = new Promise((e, n) => {
        const i = document.createElement("script");
        i.src = "https://accounts.google.com/gsi/client", i.onload = e, i.onerror = n, document.head.append(i);
      }));
      try {
        if (await G, !c(".google")) return;
        const e = [...crypto.getRandomValues(new Uint8Array(24))].map((i) => i.toString(16).padStart(2, "0")).join(""), n = x.epoch();
        window.google.accounts.id.initialize({
          client_id: v,
          nonce: e,
          auto_select: !1,
          callback: ({ credential: i }) => {
            x.epoch() === n && a.open && h(
              "google",
              { credential: i, nonce: e },
              s ? "Google account connected." : "Signed in. Choose your player name."
            );
          }
        }), window.google.accounts.id.renderButton(c(".google"), {
          theme: "outline",
          size: "large",
          shape: "rectangular",
          width: 245,
          text: s ? "continue_with" : "signin_with"
        });
      } catch {
        G = null, M("Google couldn’t load. You can use a private key.");
      }
    }
  }
  const N = () => s?.linked ? "<p>Google account connected</p>" : '<div class="google"></div>';
  function H() {
    const e = s.career, n = Ie(e.xp), i = (u) => [u?.friends, u?.bots].reduce((g, E) => [g[0] + (E?.matches || 0), g[1] + (E?.wins || 0)], [0, 0]), y = (u, [g, E], b = "wins") => "<div><strong>" + E + " <small>" + b + "</small></strong><span>" + u + "</span><small>" + g + " played</small></div>";
    return '<div class="stats">' + y("Sears & Seek", [e.night?.matches || 0, e.night?.wins || 0], "escapes") + y("Battle Royale", i(e.royale)) + y("Gun Game", i(e.modes)) + '</div><div class="xp"><b>Level ' + n.level + "</b><span>" + e.xp.toLocaleString() + ' XP total</span></div><progress value="' + n.percent + '" max="100"></progress><form data-op="save"><label>Player name and favorite runner</label><div class="row">' + fe(s.name) + '<select aria-label="Favorite runner" name="hero">' + (Ce(s.hero) ? "" : '<option value="keep" selected>Keep saved favorite (paused)</option>') + Ue.map(
      (u, g) => Ce(g) ? '<option value="' + g + '" ' + (s.hero === g ? "selected" : "") + ">" + u + "</option>" : ""
    ).join("") + '</select></div><div class="settings"><label><input type="checkbox" name="visible" ' + (s.visible ? "checked" : "") + '> Show online status</label><label><input type="checkbox" name="invites" ' + (s.invites ? "checked" : "") + '> Allow friend invites</label></div><div class="row"><button class="yes">Save changes</button>' + (t.openCareer ? O("career", "View career") : "") + '</div></form><div class="account">' + (v && !s.linked ? "<p>Connect Google to sign in to this profile.</p>" : "") + N() + O("logout", "Sign out") + "</div>";
  }
  function Y() {
    const e = J();
    if (!e)
      return z && P("party").open ? "Choose Create room, then Invite friends." : O("room", V || z ? "With friends" : "Create a room") + "  Start a room to send invites.";
    const n = t.getParty?.();
    return n && !t.canInvite?.() ? n.members.length >= n.cap ? "Party full. A seat must open before you can invite someone." : "Invite friends when your party is back in the room." : "Invite friends to " + (qe[n?.mode || e.split(":")[0]] || "your party") + ". Invites last two minutes.";
  }
  function ce() {
    return '<div class="tip">' + Y() + '</div><form class="row" data-op="add">' + W("other", "Enter friend code", T, 12) + '<button class="yes">Add friend</button></form><div class="list"></div>';
  }
  function X(e) {
    return !!e.sentRoom && e.sentRoom === J() && e.sentExpires > Date.now();
  }
  function _(e = !1) {
    const n = c(".list");
    if (!n || !s || !a.open) return;
    const i = t.getParty?.()?.members.map((b) => b.account) || [], y = J() && (!V || t.canInvite?.()), u = JSON.stringify([J(), i, Y(), R().map((b) => [b, $(b), X(b)])]);
    if (q === u && !e) return;
    q = u, c(".tip").innerHTML = Y();
    const g = d.activeElement?.dataset, E = (b) => $(b) ? 0 : b.kind === "incoming" ? 1 : b.kind === "friend" ? b.online ? 2 : 3 : b.kind === "sent" ? 4 : 5;
    n.innerHTML = [...R()].sort((b, F) => E(b) - E(F) || b.name.localeCompare(F.name)).map((b) => {
      const F = (Ye, Qe, Ze = "") => O(Ye, Qe, b.id, Ze), Z = b.kind === "friend", Oe = $(b), Xe = Oe ? se(b) + " · Until " + new Date(b.expires).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : i.includes(b.id) ? "In your party" : X(b) ? "Invite sent" : Z ? b.online ? "Online" : "Offline" : { incoming: "Friend request", sent: "Request sent", block: "Blocked" }[b.kind];
      let Me = Oe ? F("join", "Join now", "yes") + F("dismiss", "Dismiss") : b.kind === "incoming" ? F("accept", "Accept", "yes") + F("remove", "Decline") : b.kind === "sent" ? F("remove", "Cancel") : b.kind === "block" ? F("unblock", "Unblock") : y && !i.includes(b.id) && !X(b) ? F("invite", "Invite", "yes") : "";
      return (Z || b.kind === "incoming") && (Me += '<details><summary aria-label="Manage ' + b.name + '">•••</summary><div>' + (Z ? F("remove", "Remove") : "") + F("block", "Block") + "</div></details>"), "<article>" + re(b.hero) + '<div class="person"><b>' + b.name + '</b><span class="' + (b.online ? "on" : "") + '">' + Xe + "</span></div>" + Me + "</article>";
    }).join("") || '<p class="empty">Copy your code above and send it to a friend. Accept their request here to play together.</p>', g?.act && g.id && c('[data-act="' + g.act + '"][data-id="' + g.id + '"]')?.focus({ preventScroll: !0 });
  }
  function he() {
    const { device: e, account: n } = I.collections, i = bt(e, n), y = i.tapes.length + i.outtakes.length, u = (g, E, b) => '<article><div class="person"><b>' + g + "</b><span>" + e[E].length + " on this device</span></div><strong>" + n[E].length + " / " + b + "</strong></article>";
    return "<h2>Sears &amp; Seek</h2><p>Saved to " + s.name + " across devices</p>" + u("Night tapes", "tapes", 6) + u("Outtakes", "outtakes", 5) + (y ? "<p>Import " + y + " more " + (y === 1 ? "unlock" : "unlocks") + " from this device? On a shared computer, check that these belong to you. Only unlock IDs are copied. No audio or guest XP leaves this device.</p>" + O("import", "Import to " + s.name, "", "yes") : "<p>All unlocks on this device are in your account. New ones are saved when you finish a night.</p>");
  }
  function ee() {
    return I.status === "restoring" ? '<p role="status">Restoring your profile…</p>' + O("guest", "Continue as guest") : I.status === "offline" ? '<p>Your account is offline. Your saved progress is safe.</p><div class="row">' + O("retry", "Retry", "", "yes") + O("guest", "Continue as guest") + "</div>" : "";
  }
  function we() {
    const e = c(".pending");
    if (!e) return;
    const n = I.pending.find((y) => y.status === "failed"), i = I.pending.length ? n ? "<span>Match XP is waiting to sync.</span>" + O("retry-match", "Retry save", "", "yes") : "<span>Saving match XP…</span>" : "";
    e.innerHTML !== i && (e.innerHTML = i);
  }
  function te() {
    if (M(""), c("h1").textContent = s ? s.name : "Profile & friends", L) {
      w.innerHTML = "<h2>Save your private sign-in key</h2><p>Use this key to sign in on another device. Anyone with it can open your profile. This is the only time it’s shown.</p><code>" + L + '</code><div class="row">' + O("key", "Copy private key") + O("saved", "I saved it", "", "yes") + "</div>";
      return;
    }
    if (ee()) {
      w.innerHTML = ee();
      return;
    }
    if (!s) {
      w.innerHTML = (I.status === "expired" ? '<p role="status">Your session expired. Sign in again or continue as a guest.</p>' + O("guest", "Continue as guest") : "") + (x.suspended() ? O("retry", "Retry saved sign-in") : "") + "<p>Keep your level, unlocks and friends across all three games. Guest progress stays on this device.</p>" + N() + '<form data-op="create"><label>Create a profile with a private key</label><div class="row">' + fe() + '<button class="yes">Create profile</button></div><small>2–12 letters, numbers, underscores or dashes</small></form><form data-op="login"><label>Already have a key?</label><div class="row"><input name="recovery" type="password" placeholder="Private sign-in key" aria-label="Private sign-in key" required autocomplete="off" maxlength="64"><button>Sign in</button></div></form>', A();
      return;
    }
    w.innerHTML = "<section>" + re(s.hero) + '<div class="person"><small>Friend code</small><b id="myCode">' + s.id + "</b></div>" + O("copy", "Copy code") + O("link", "Copy link") + "</section><nav>" + O("friends", "Friends", "", S === "friends" ? "active" : "") + O("profile", "My profile", "", S === "profile" ? "active" : "") + O("collection", "Night library", "", S === "collection" ? "active" : "") + '</nav><div class="pending" role="status"></div>' + (S === "profile" ? H() : S === "collection" ? he() : ce()), we(), A(), _(!0);
  }
  function D(e = "friends") {
    S = e, p.hidden = !0, te(), a.open || a.showModal(), _(!0), x.hasSession() && !j && m("get").then(() => {
      !c("#myCode") && s && !L && te();
    }).catch(l), !v && (S === "profile" || !s) && fetch(De + "/config").then((n) => n.json()).then((n) => {
      v = n.clientId, v && a.open && (s && S === "profile" && !s.linked && c(".google") && c(".google").setAttribute("aria-label", "Connect your Google account"), A());
    }).catch(() => {
    });
  }
  a.addEventListener("cancel", (e) => {
    (L || j) && e.preventDefault();
  }), a.addEventListener("close", () => {
    a.open || (w.replaceChildren(), M(""));
  });
  for (const e of ["keydown", "keyup", "keypress", "mousedown", "pointerdown", "wheel"])
    a.addEventListener(e, (n) => n.stopPropagation());
  a.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = new FormData(e.target), i = e.target.dataset.op;
    i === "login" && h(i, { recovery: n.get("recovery").trim().toLowerCase() }), i === "create" && h(i, {
      name: n.get("handle").trim(),
      hero: Ee(t.runner?.() ?? k?.runner?.() ?? 0)
    }), i === "add" && h(i, { other: n.get("other").toUpperCase().replace(/[\s-]/g, "") }, "Request sent."), i === "save" && h(
      i,
      {
        name: n.get("handle").trim(),
        hero: n.get("hero") === "keep" ? s.hero : Number(n.get("hero")),
        visible: n.has("visible"),
        invites: n.has("invites")
      },
      "Changes saved."
    );
  }), a.addEventListener("click", async (e) => {
    e.stopPropagation();
    const n = e.target.closest("button[data-act]");
    if (!n || j) return;
    const { act: i, id: y } = n.dataset;
    if (i === "close") {
      L ? M("Save your sign-in key before closing.") : a.close();
      return;
    }
    if (i === "saved") {
      L = "", te();
      return;
    }
    if (i === "profile" || i === "friends" || i === "collection") {
      D(i), c(".active")?.focus({ preventScroll: !0 });
      return;
    }
    if (["copy", "key", "link"].includes(i)) {
      try {
        const u = V ? location.pathname : "/";
        await navigator.clipboard.writeText(
          i === "key" ? L : i === "link" ? location.origin + u + "?friend=" + s.id : s.id
        ), M(
          i === "key" ? "Private key copied. Store it somewhere safe." : i === "link" ? "Friend link copied." : "Friend code copied."
        );
      } catch {
        M("Select the code and copy it manually.");
      }
      return;
    }
    if (i === "retry") {
      x.retry().catch(l);
      return;
    }
    if (i === "retry-match") {
      const u = I.pending.find((g) => g.status === "failed");
      u && x.retry(u.id).catch(l);
      return;
    }
    if (i === "guest") {
      x.continueAsGuest(), a.close();
      return;
    }
    if (i === "career") {
      a.close(), t.openCareer?.();
      return;
    }
    if (i === "import") {
      n.dataset.confirm ? await h("collection", { collection: I.collections.device }, "Unlocks saved to your account.") : (n.dataset.confirm = "1", n.textContent = "Confirm import", M("Save these unlocks to " + s.name + " (" + s.id + ")?"));
      return;
    }
    if (i === "room") {
      a.close(), V ? t.openParty?.() : z ? P("friends").click() : P("invite").click();
      return;
    }
    if (i === "join") {
      const u = R().find((g) => g.id === y);
      if (!V && J() && n.textContent !== "Leave & join") {
        n.textContent = "Leave & join", M("This will leave your current room. Click again to switch.");
        return;
      }
      u && ve(u).catch((g) => {
        a.open || D(), l(g);
      });
      return;
    }
    if (["remove", "block"].includes(i) && R().find((u) => u.id === y)?.kind === "friend" && !n.dataset.confirm) {
      n.dataset.confirm = "1", n.textContent = "Confirm";
      return;
    }
    if (i === "invite") {
      try {
        await de(y, J(), t.getParty?.()?.mode) && M("Invite sent. They have two minutes to join.");
      } catch (u) {
        l(u);
      }
      return;
    }
    if (i === "dismiss") {
      const u = R().find((g) => g.id === y);
      u && await h(i, ae(u), "Invite dismissed.");
      return;
    }
    await h(i, { other: y }, i === "accept" ? "Friend added." : "");
  });
  const U = () => {
    x.hasSession() && !j && !document.hidden && m("get").catch((e) => {
      a.open && l(e);
    });
  };
  let ge = Date.now();
  setInterval(() => {
    const e = z && P("party")?.dataset.invite || t.getParty?.() || a.open && S === "friends";
    Date.now() - ge >= (e ? 2500 : 9700) && (ge = Date.now(), U()), a.open && _();
  }, 1250), document.addEventListener("visibilitychange", U);
  const le = /* @__PURE__ */ new Set();
  async function de(e, n, i) {
    if (!s) throw Error("Sign in to invite friends.");
    const y = R().find((g) => g.id === e), u = /^[A-HJ-NP-Z2-9]{8}$/.test(n) ? "party:" + n : n;
    if (y?.kind !== "friend") throw Error("Add this player as a friend first.");
    if (!u || V && (u !== J() || !t.canInvite?.()))
      throw Error("Open a room with an available seat.");
    if (t.getParty?.()?.members.some((g) => g.account === e)) throw Error("Already in your party.");
    if (le.has(e) || u === y.sentRoom && y.sentExpires > Date.now())
      throw Error("Invite already sent.");
    le.add(e);
    try {
      return !!await m("invite", { other: e, room: u, mode: i });
    } finally {
      le.delete(e);
    }
  }
  let xe;
  const Q = {
    open: D,
    close() {
      return L || j ? !1 : (a.open && a.close(), !0);
    },
    ready: K,
    name: ie,
    hasSession: x.hasSession,
    snapshot: x.snapshot,
    subscribe: x.subscribe,
    configure(e) {
      Object.assign(t, e), _();
    },
    continueAsGuest: x.continueAsGuest,
    retry: x.retry,
    setKnife: (e) => x.cosmetic("knife", { knife: e }),
    openChest: (e) => x.cosmetic("openChest", { index: e }),
    equip: (e) => x.cosmetic("equip", { badge: e }),
    invite: de,
    async joinInvite(e) {
      const n = R().find((i) => i.id === e);
      if (!n) throw Error("Invite unavailable.");
      return ve(n);
    },
    async dismissInvite(e) {
      const n = R().find((i) => i.id === e);
      return !n || !$(n) ? !1 : !!await m("dismiss", ae(n));
    },
    roomUser: () => s?.id,
    relation: (e) => e === s?.id ? "self" : R().find((n) => n.id === e)?.kind,
    async roomFriend(e) {
      const n = R().find((i) => i.id === e)?.kind;
      if (!(n && n !== "incoming")) {
        if (j) throw Error("Please finish your profile change first.");
        j = !0;
        try {
          await m(n === "incoming" ? "accept" : "add", { other: e });
        } catch (i) {
          throw await m("get").catch(() => {
          }), i;
        } finally {
          j = !1;
        }
      }
    },
    async roomTicket() {
      if (s)
        return await m("roomTicket") || void 0;
    },
    connectGame() {
      return {
        ...x.bindGame(),
        name: ie,
        ready: K,
        open: D,
        hasSession: x.hasSession,
        roomUser: Q.roomUser,
        roomTicket: Q.roomTicket,
        roomFriend: Q.roomFriend,
        relation: Q.relation,
        snapshot: x.snapshot,
        subscribe: x.subscribe,
        setKnife: Q.setKnife,
        openChest: Q.openChest,
        equip: Q.equip
      };
    },
    startNight() {
      xe = x.bindGame(), a.open && !L && a.close();
    },
    earnNightUnlock(e, n) {
      (xe ??= x.bindGame()).earnNightUnlock(e, n);
    },
    record: (e) => x.record("record", e),
    recordNight(e) {
      const n = xe || x.bindGame();
      return xe = null, n.recordNight(e);
    },
    lobby(e) {
      e && pe(), P("direct17") && (P("direct17").hidden = !e || !s);
    },
    town(e) {
      const n = document.createElement("button");
      return n.id = "direct17", n.className = "edge", n.hidden = !0, n.textContent = "Invite friends", n.onclick = () => D(), n.style.cssText = "width:100%;margin-top:7px;padding-block:6px", P("actions").after(n), k = e, P("social").onclick = () => D(), r(), {
        session: () => {
        },
        profile: ie,
        accountId: () => s?.id,
        career: () => s && structuredClone(s.career),
        setKnife: (i) => h("knife", { knife: i }),
        openChest: (i) => h("openChest", { index: i }),
        equip: (i) => h("equip", { badge: i })
      };
    },
    join(e, n, i) {
      try {
        if (new URLSearchParams(location.search).get("join") === "1" && sessionStorage.getItem("efd:join17") === "#room=" + e) {
          sessionStorage.removeItem("efd:join17"), K.then(() => n(e));
          return;
        }
      } catch {
      }
      i(e);
    }
  };
  if (z) {
    const e = document.createElement("button");
    e.id = "nightProfile", e.setAttribute("aria-label", "Friends and profile"), e.onclick = () => D(), P("mute").before(e), r();
  }
  const Ve = z ? P("menu") : document.body;
  new MutationObserver(() => {
    s && r();
  }).observe(Ve, { attributes: !0, attributeFilter: [z ? "hidden" : "data-view"] }), z && new MutationObserver(pe).observe(P("party"), {
    attributes: !0,
    attributeFilter: ["data-invite"]
  });
  const $e = new URLSearchParams(location.search);
  return T && !_e && !["join", "room", "party"].some((e) => $e.has(e)) && !location.hash && K.then(() => D()), Q;
}
const Be = _e && window.frameElement ? window.parent.danville17 : null;
window.danville17 = Be?.connectGame ? xt(Be) : kt();
