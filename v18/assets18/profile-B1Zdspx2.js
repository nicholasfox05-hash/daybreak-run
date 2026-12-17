const at = Object.freeze([1, 3, 5, 7]), Te = (t) => Number.isInteger(t) && t >= 0 && !at.includes(t), Ge = (t) => Te(t) ? t : 0, ue = () => ({ matches: 0, wins: 0, kills: 0, outs: 0, powers: 0, best: 0, xp: 0 });
function qe() {
  return {
    xp: 0,
    badge: 0,
    modes: { friends: ue(), bots: ue() },
    runners: {},
    daily: null,
    history: []
  };
}
function Ie(t, n = !1) {
  let c = n ? 100 : 140, p = 1;
  const f = n ? 50 : 30, d = n ? 10 : 300;
  for (; t >= c && p < d; )
    t -= c, c = n ? c + f : Math.min(c + f, 1610), p++;
  const w = p === d;
  return { level: p, need: c, current: w ? c : t, max: w, percent: w ? 100 : Math.floor(100 * t / c) };
}
const ze = [
  { name: "Sunrise", color: "#ff844d", level: 1, shape: 0 },
  { name: "Pacific", color: "#56e5fa", level: 2, shape: 1 },
  { name: "Afterglow", color: "#fd7fb6", level: 4, shape: 2 },
  { name: "High voltage", color: "#ebee59", level: 7, shape: 3 },
  { name: "Night shift", color: "#b69aff", level: 12, shape: 1 },
  { name: "Gold rush", color: "#ffc743", level: 20, shape: 2 },
  { name: "Evergreen", color: "#56ffc3", level: 35, shape: 0 },
  { name: "Summit", color: "#f1fbff", level: 50, shape: 3 }
];
function ct(t, n) {
  if (!Number.isInteger(t) || t < 0) return null;
  if (ze[t]) return ze[t];
  const c = t - ze.length, p = Te(c) && n[c];
  return p ? { hero: c, name: p.name + " ace", color: p.color, shape: 4 } : null;
}
function lt(t, n) {
  return !!n && (n.level ? Ie(t.xp).level >= n.level : Ie(t.runners[n.hero]?.xp || 0, !0).level >= 3);
}
const dt = [
  ["Clock in", "matches", 1, 35],
  ["Hat trick", "kills", 3, 40],
  ["Power play", "powers", 2, 40],
  ["Double shift", "matches", 2, 60],
  ["Clean sweep", "wins", 1, 75],
  ["On a roll", "kills", 10, 65],
  ["Overtime", "matches", 3, 75],
  ["Encore", "powers", 4, 60],
  ["Rising star", "kills", 6, 50]
], Ze = (t) => Math.floor(t / 864e5);
function ft(t, n = Date.now()) {
  const c = Ze(n), p = t.daily?.day === c ? t.daily : {};
  return Array.from({ length: 3 }, (f, d) => {
    const [w, z, s, O] = dt[(c + d * 2) % 3 * 3 + d], P = { matches: "matches", kills: "eliminations", wins: "wins", powers: "abilities used" }[z];
    return {
      name: w,
      key: z,
      goal: s,
      reward: O,
      label: s === 1 ? P.replace(/matches/, "match").replace(/wins/, "win") : P,
      value: Math.min(s, p[z] || 0)
    };
  });
}
function Fe(t, n) {
  const c = t.history.find((x) => x.id === n.id);
  if (c) return c;
  const p = t.xp, f = Ze(n.at), d = ft(t, n.at), w = t.runners[n.hero] ??= ue(), z = w.xp, s = t.daily?.day === f ? t.daily : t.daily = { day: f, ...ue() }, O = Number(n.won), P = n.mode === "friends" ? 60 : 30, S = Math.min(n.kills, 25) * (n.mode === "friends" ? 8 : 4), N = O * (n.mode === "friends" ? 70 : 35), I = n.place ? t.royale ??= { friends: ue(), bots: ue() } : t.modes;
  for (const x of [s, w, I[n.mode]])
    x.matches++, x.wins += O, x.kills += n.kills, x.powers += n.powers, x.outs += n.outs, x.best = Math.max(x.best, n.score);
  const A = d.filter((x) => x.value < x.goal && s[x.key] >= x.goal), R = A.reduce((x, $) => x + $.reward, 0), j = P + S + N, F = j + R;
  w.xp += j, t.xp += F, I[n.mode].xp += F;
  const v = {
    ...n,
    before: p,
    startMastery: z,
    base: P,
    action: S,
    victory: N,
    bonus: R,
    mastery: j,
    xp: F,
    completed: A.map((x) => x.name)
  };
  return t.history = [v, ...t.history].slice(0, 10), v;
}
const ut = ":host{all:initial;--a: var(--tint, #ffcb5a);--b: #233f48;--t: #b9d0d3}*{box-sizing:border-box}dialog{color:#fff9e8;background:linear-gradient(136deg,#183138,#0a191f 83%);border:1px solid #adcccf44;border-radius:5px;width:min(552px,94vw);max-width:calc(100vw - 12px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px));padding:clamp(14px,3.6vw,30px);max-height:calc(100dvh - 24px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));box-shadow:0 32px 110px #0009;font:500 16px/1.4 Barlow,system-ui,sans-serif;font-variant-numeric:tabular-nums;overflow:auto;color-scheme:dark;overscroll-behavior:contain;scrollbar-width:thin;-webkit-user-select:text;user-select:text}dialog::backdrop{background:#040910c9;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}h1,h2,b,strong{font-weight:800;line-height:1.12}h1{margin:6px 0 0;font:400 clamp(25px,6vw,38px)/1.12 Anton,Impact,system-ui;overflow-wrap:anywhere;letter-spacing:-.012em}h2{font:400 23px/1.12 Cond,Barlow Condensed,system-ui;margin:20px 0 0}p,.tip{color:#cedee2;font-size:16px;margin:16px 0}header,.row,article,section,nav,.account,.settings,.xp{display:flex;align-items:center;gap:9px}header,.xp,.account{justify-content:space-between}header{padding-bottom:14px;border-bottom:1px solid #ffffff1c}small{font-size:13px;color:var(--t);font-weight:600}header small{font:400 14px Cond,Barlow Condensed,system-ui;color:var(--a);letter-spacing:.15em}button,input,select{font:inherit;outline-offset:3px;color:inherit;background:var(--b);padding:10px 13px;border:1px solid transparent;border-radius:3px;min-width:0}button,summary{cursor:pointer;font:400 17px/1.15 Cond,Barlow Condensed,system-ui;letter-spacing:.025em;text-transform:uppercase;transition:background .15s,transform .14s;touch-action:manipulation;min-height:44px}button{overflow-wrap:anywhere;text-wrap:balance;max-width:100%}button:active{transform:scale(.97)}button:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #fff;outline-offset:2px}button:hover,summary:hover{background:#365166}header button{font-size:25px;line-height:1;width:44px;flex:none;padding:5px}button.yes{background:var(--a);color:#1d100a}button.yes:hover{background:#ffbb8b}input,select{background:#09131c;border-color:#425566;flex:1;font-size:16px;min-height:44px}input::placeholder{color:#91a5b3}label{display:block;font-weight:600;font-size:14px;margin-bottom:7px}form+form,.account{border-top:1px solid #ffffff1e;margin-top:20px;padding-top:16px}form small{display:block;margin-top:7px}.account,.settings{flex-wrap:wrap}.settings{margin:16px 0;gap:8px 16px}.settings label{font-weight:500;cursor:pointer;color:#d6e0e8}input[type=checkbox]{width:18px;min-height:0;height:18px;margin-right:6px;accent-color:var(--a);vertical-align:middle}output{display:block;color:#ffd0ab;font-size:15px;min-height:20px;margin-top:10px}section{margin:14px 0 20px}img{border-radius:4px;object-fit:cover;object-position:center 24%;height:48px;width:48px;background:#243848}.person{display:grid;gap:2px;flex:1;min-width:92px;overflow-wrap:anywhere}.person span{font-size:14px;color:var(--t)}.person span.on{color:#7ff0c0}#myCode,code{font:700 16px monospace;letter-spacing:.06em}code{overflow-wrap:anywhere;display:block;padding:16px;background:#09131c;border-radius:8px;margin-bottom:20px;color:#ffe2cd}nav{gap:0;border-bottom:1px solid #ffffff22}nav button{flex:1;background:none;border-radius:0;color:var(--t);border-bottom:2px solid transparent;padding-inline:4px}nav button.active{border-color:var(--a);color:var(--a)}.list{margin-top:14px}article{padding:10px 0;border-bottom:1px solid #ffffff16;flex-wrap:wrap}article img{width:40px;height:40px}article button,section button{font-size:16px;padding:9px 11px}summary{list-style:none;padding:8px;border-radius:5px;min-width:44px;display:grid;place-content:center}details[open]{flex-basis:100%;display:flex;justify-content:end}.empty{color:var(--t);margin:20px 0 0;padding:14px;border:1px dashed #ffffff26;border-radius:8px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:18px 0}.stats>div{background:#29475070;border-radius:3px;padding:11px;display:grid;gap:5px}strong{font:400 26px/1.2 Cond,Barlow Condensed,system-ui;color:#fff}.stats span{font-size:14px;font-weight:700}.xp{font-size:15px;color:#d9e9f3}progress{width:100%;accent-color:var(--a);margin:6px 0 14px;height:10px}.google:not(:empty){margin:10px 0 16px}.account .google,.account p{margin:0}@media(max-width:460px){section{flex-wrap:wrap}section img{display:none}article button,section button{padding:8px;font-size:15px}article img{width:30px;height:34px}#myCode{font-size:14px}.stats>div{padding:7px}input,select,button{padding:9px 7px;font-size:16px}.stats span{font-size:13px}.stats small{font-size:12px}.row{gap:5px}}#alert17{position:fixed;top:clamp(60px,10vh,100px);right:3vw;max-width:90vw;z-index:60;box-shadow:0 8px 28px #0005;background:#132431;color:#fff;border:1px solid #ff915a;border-left:4px solid #ff915a;font:600 14px/1.5 system-ui;padding:12px 16px}#alert17:hover{background:#264255}@media(max-width:440px){section{gap:5px}section button{padding:7px 5px;font-size:14px}}a{font-size:14px;color:var(--t);text-underline-offset:3px}a:hover{color:#fff}.google iframe{color-scheme:light}.google:not(:empty){width:max-content;max-width:100%;margin-inline:auto}.settings label{display:flex;align-items:center;min-height:44px;margin:0}.settings{margin:8px 0}.account{gap:12px}.person b{font-weight:600;font-size:17px}.pending:not(:empty){display:flex;gap:12px;justify-content:space-between;align-items:center;color:var(--a);margin-top:12px}.tip:has(button){display:flex;align-items:center;gap:12px}.tip button{flex:none}@media(max-width:460px){article:has([data-act=join]) .person,article:has([data-act=accept]) .person{flex-basis:calc(100% - 44px)}article:has([data-act=join])>button,article:has([data-act=accept])>button{flex:1}}@media(max-width:380px){dialog{padding:12px}.row{flex-wrap:wrap}input:not([type=checkbox]),select{min-width:min(130px,100%)}nav button{font-size:15px}.stats strong small{display:block}.stats>div{padding:6px}.person{min-width:106px}section button{padding:6px}}@media(prefers-reduced-motion:reduce){*{transition:none!important;transform:none!important}}", pt = [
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
], et = pt.map(([t, n, c, p, f], d) => ({
  id: d,
  name: t,
  rank: n,
  base: "#" + c,
  glint: "#" + p,
  form: f
}));
function ht(t, n, c) {
  return Number.isInteger(t) && !!et[t] && (t === 0 || (t === 1 ? !1 : !!n.chests?.slice(0, n.opened || 0).includes(t)));
}
function gt(t, n) {
  return !Number.isInteger(n) || n < 0 || !t.chests?.[n] || n > (t.opened || 0) ? !1 : (t.opened = Math.max(t.opened || 0, n + 1), !0);
}
function Le(t, n = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296) {
  const c = Math.floor(Ie(t.xp).level / 10);
  if (!c) return !1;
  const p = t.chests ??= [];
  if (p.length >= c) return !1;
  const f = et.slice(2).filter((w) => !p.includes(w.id)), d = (w) => [0, 0, 8, 5, 3, 1][w.rank] || 10;
  for (; p.length < c && f.length; ) {
    let w = n() * f.reduce((s, O) => s + d(O), 0);
    const z = f.findIndex((s) => (w -= d(s)) < 0);
    p.push(f.splice(z, 1)[0].id);
  }
  return !0;
}
const je = /* @__PURE__ */ new Map(), tt = {
  getItem(t) {
    if (je.has(t)) return je.get(t);
    try {
      return localStorage.getItem(t);
    } catch {
      return null;
    }
  },
  setItem(t, n) {
    try {
      localStorage.setItem(t, n), je.delete(t);
    } catch {
      je.set(t, String(n));
    }
  }
}, mt = [
  ["electric", "Power nap", "Time a perfect fix or quick start.", (t) => t.clean > 0],
  ["quiz", "Who told you?", "Get three calls right in a row.", (t) => t.record >= 3],
  ["twin", "Seeing double", "Break a chase with a tape.", (t) => t.fooled > 0],
  ["ride", "Two wheels", "Escape the neighborhood.", (t, n) => n],
  ["ghost", "Nobody home", "Escape without getting caught.", (t, n) => n && !t.grabs]
];
function vt(t) {
  return tt.getItem("seek17-take-" + t) === "yes" || !!globalThis.danville17?.hasNightUnlock?.("outtakes", t);
}
const yt = [
  ["radio", "Live on air", "Bring the interview to the getaway car.", "lure"],
  ["solo", "One-man show", "Send Sears to the phone in solo play.", "search"],
  ["phone", "Wrong number", "Use the recording to distract Sears by phone.", "steps"],
  ["rescue", "Second chance", "Get a friend out of the interview chair.", "interview"],
  ["quiet", "Quiet getaway", "Escape without stealing the interview.", "escape"],
  ["clean", "Lights out", "Finish a fuse in the green zone.", "lights"]
], bt = "seek17-night-scenes";
let wt = {};
function xt() {
  try {
    const t = JSON.parse(tt.getItem(bt));
    if (t && typeof t == "object" && !Array.isArray(t)) return t;
  } catch {
  }
  return wt;
}
function kt(t) {
  return !!xt()[t] || !!globalThis.danville17?.hasNightUnlock?.("tapes", t);
}
const Je = (t) => t.map(([n]) => n), Ue = { tapes: Je(yt), outtakes: Je(mt) }, Ce = () => ({ tapes: [], outtakes: [] });
function Re() {
  return {
    tapes: Ue.tapes.filter(kt),
    outtakes: Ue.outtakes.filter(vt)
  };
}
function St(t, n) {
  return {
    tapes: t.tapes.filter((c) => !n.tapes.includes(c)),
    outtakes: t.outtakes.filter((c) => !n.outtakes.includes(c))
  };
}
function Ct(t, n) {
  if (!n || Object.keys(n).length !== 2) return null;
  const c = Ce();
  for (const [p, f] of Object.entries(Ue)) {
    const d = n[p];
    if (!Array.isArray(d) || d.length > 32 || d.some((w) => !f.includes(w))) return null;
    c[p] = f.filter((w) => t?.[p]?.includes(w) || d.includes(w));
  }
  return c;
}
function Be(t, n) {
  const c = t.night ??= { matches: 0, wins: 0, saves: 0, best: 0, xp: 0 }, p = 30 + (n.won ? 65 : 0) + Math.min(25, n.saves * 5), f = t.xp;
  return c.matches++, c.wins += Number(n.won), c.saves += n.saves, c.best = Math.max(c.best, n.points), c.xp += p, t.xp += p, { ...n, before: f, xp: p };
}
const Se = "efd:session:17", fe = "daybreak-guest-career-11", be = "efd:guest-match:18:", nt = 64, Z = (t) => !!t.room && t.expires > Date.now(), De = ["record", "night"], ne = (t) => {
  try {
    return localStorage.getItem(t);
  } catch {
    return;
  }
}, ee = (t, n) => {
  try {
    return n ? localStorage.setItem(t, n) : localStorage.removeItem(t), !0;
  } catch {
    return !1;
  }
}, It = (t) => ee(fe, JSON.stringify(t));
function He() {
  const t = [];
  try {
    for (let n = 0; n < localStorage.length && t.length < nt; n++) {
      const c = localStorage.key(n);
      c?.startsWith(be) && t.push(c);
    }
  } catch {
  }
  return t;
}
function Ke({ night: t, result: n }) {
  const c = (p) => Number.isSafeInteger(p) && p >= 0;
  return !n || !c(n.at) || !c(n.hero) || n.hero >= 10 || typeof n.won != "boolean" || typeof n.id != "string" ? !1 : t === !0 ? /^[a-z0-9]{5,18}-[a-z0-9]{1,9}$/.test(n.id) && c(n.saves) && c(n.points) : t === !1 && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(n.id) && ["bots", "friends"].includes(n.mode) && [n.site, n.kills, n.outs, n.score, n.powers].every(c) && (!n.place || c(n.place) && n.place <= 50);
}
function ot() {
  try {
    return typeof navigator.locks?.request == "function";
  } catch {
    return !1;
  }
}
async function We(t, n) {
  let c = !1;
  try {
    if (ot())
      return await navigator.locks.request(fe, { signal: t }, async () => {
        if (t.aborted) return !1;
        c = !0;
        const p = n();
        return await new Promise((f) => setTimeout(f, 0)), p;
      });
  } catch (p) {
    if (c) throw p;
  }
  return t.aborted ? !1 : n();
}
function _e(t) {
  try {
    const n = JSON.parse(t ?? ne("daybreak-guest-career-10")), c = (f) => Number.isSafeInteger(f) && f >= 0, p = (f) => f && Object.keys(ue()).every((d) => c(f[d]));
    return !n || !c(n.xp) || !c(n.badge) || !p(n.modes?.friends) || !p(n.modes?.bots) || n.royale && (!p(n.royale.friends) || !p(n.royale.bots)) || n.daily && !p(n.daily) || !n.runners || !Object.values(n.runners).every(p) || !Array.isArray(n.history) || n.history.length > 10 || n.history.some(
      (f) => !f || !c(f.hero) || f.hero >= 10 || !c(f.xp) || !c(f.site) || !c(f.score) || !["bots", "friends"].includes(f.mode) || f.place != null && (!c(f.place) || !f.place || f.place > 50)
    ) ? qe() : ((Le(n) || !t) && It(n), n);
  } catch {
    return qe();
  }
}
function Pt(t, n, c, p) {
  const f = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Set();
  let z = ne(Se) || "", s = z, O = !1, P = s ? "restoring" : "guest", S = null, N = ne(fe), I = _e(N);
  const A = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map();
  let j = new AbortController(), F = null, v = 0, x = 0, $ = Promise.resolve(), J, pe = Re(), D, H = "";
  function L() {
    const i = S?.contacts ?? [];
    return structuredClone({
      status: P,
      profile: S,
      career: S?.career ?? I,
      contacts: i,
      reward: F,
      notifications: i.filter((l) => Z(l) || l.kind === "incoming"),
      collections: { device: pe, account: S ? S.career.collection || Ce() : null },
      pending: [...d, ...R].map(([l, a]) => ({ id: l, status: a.status }))
    });
  }
  function M() {
    clearTimeout(D);
    const i = S?.contacts.flatMap((a) => [a.expires, a.sentExpires]).filter((a) => a > Date.now());
    i?.length && (D = setTimeout(M, Math.max(1, Math.min(...i) - Date.now() + 1)));
    const l = L();
    for (const a of f)
      try {
        a(l);
      } catch (u) {
        console.error("Profile listener failed", u);
      }
  }
  function Pe(i) {
    return f.add(i), i(L()), () => f.delete(i);
  }
  function oe(i, l) {
    v++, B(), x++, $ = Promise.resolve(), J = null, s = i, P = l, O = !1, S = F = null, H = "", d.clear(), w.clear(), p(), M(), l === "guest" && we();
  }
  function T() {
    const i = ne(Se);
    return i === void 0 || (i || "") === z ? !0 : (z = i || "", oe(z, z ? "restoring" : "guest"), z && V("get").catch(() => {
    }), !1);
  }
  function he(i) {
    ee(Se, i) && (z = i);
  }
  function W() {
    if (H)
      try {
        d.size ? sessionStorage.setItem(
          H,
          JSON.stringify([...d.values()].map(({ op: i, fields: l }) => ({ op: i, fields: l })))
        ) : sessionStorage.removeItem(H);
      } catch {
      }
  }
  async function ge(i) {
    if (!(H || !s))
      try {
        const l = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("efd:retry:" + s));
        if (v !== i || H) return;
        H = "efd:pending:18:" + Array.from(new Uint8Array(l), (a) => a.toString(16).padStart(2, "0")).join("");
        for (const { op: a, fields: u } of JSON.parse(sessionStorage.getItem(H) || "[]"))
          De.includes(a) && u?.result?.id && !d.has(u.result.id) && d.set(u.result.id, { op: a, fields: u, status: "failed" });
      } catch {
      }
  }
  async function ie(i, l, a, u) {
    if (a !== v || !T()) return !1;
    const m = () => a === v && (i !== "get" || u === x) && T();
    let C;
    try {
      const r = await fetch(t + "/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...l, op: i, session: s, lobbyVersion: 18 }),
        signal: AbortSignal.timeout(i === "roomTicket" ? 4500 : 1e4),
        keepalive: De.includes(i) || i === "logout" || i === "dismiss"
      });
      if (C = await r.json(), !r.ok || !C || !C.error && !["roomTicket", "logout"].includes(i) && (!C.id || !C.career || !Array.isArray(C.contacts)))
        throw Error("Profile unavailable.");
    } catch {
      if (!m()) return !1;
      throw s && P !== "offline" && (P = "offline", M()), Error("Can’t reach profiles. Please retry.");
    }
    if (!m()) return !1;
    if (C.error)
      throw C.error === "Sign in again." ? (he(""), oe("", "expired")) : P === "restoring" && (P = "offline", M()), Error(C.error);
    if (i === "roomTicket") return C.ticket;
    if (i === "logout")
      return he(""), oe("", "guest"), window.google?.accounts?.id.disableAutoSelect(), !0;
    const { session: G, recovery: q, receipt: te, ...ce } = C;
    G && (B(), s = G, O = !1, v++, x++, H = "", (!S || S.id !== ce.id) && (F = null, w.clear(), d.clear()), he(G));
    const e = v;
    if (H || await ge(e), e !== v || !T() || !G && !m()) return !1;
    q && c(q);
    const o = P !== "signedIn" || JSON.stringify(S) !== JSON.stringify(ce);
    return S = ce, P = "signedIn", o && !De.includes(i) && M(), te || !0;
  }
  function V(i, l = {}) {
    const a = v;
    if (i === "roomTicket") return ie(i, l, a);
    if (i === "get") {
      if (!s) return Promise.resolve(!1);
      if (J) return J;
      const m = x, C = $.then(() => m === x && ie(i, l, a, m));
      J = C;
      const G = () => {
        J === C && (J = null);
      };
      return C.then(G, G), C;
    }
    x++, J = null;
    const u = $.then(() => ie(i, l, a));
    return $ = u.catch(() => {
    }), u;
  }
  function me(i, l) {
    w.has(i) || (w.add(i), l.local && w.size > 128 && w.delete(w.values().next().value), F = { id: i, ...l }, M(), window.dispatchEvent(new CustomEvent("danville:reward", { detail: structuredClone(F) })));
  }
  function Y(i, l, a) {
    const u = l ? "nightIds" : "guestShotIds";
    if (!(i.history.some((m) => m.id === a.id) || i[u]?.includes(a.id)))
      return i[u] = [a.id, ...i[u] ?? []].slice(0, 100), l ? Be(i, a) : Fe(i, a);
  }
  function re() {
    const i = ne(fe);
    if (i === void 0 || i === N) return;
    const l = i === null && N !== void 0;
    if (N = i, l) {
      for (const u of [...R.keys(), ...A.keys()]) ee(be + u, "");
      B(), A.clear(), I = qe(), F?.local && (F = null);
      return;
    }
    const a = _e(i);
    if (A.size) {
      for (const { night: m, result: C } of A.values()) Y(a, m, C);
      const u = Math.floor(Ie(a.xp).level / 10);
      for (const m of I.chests?.slice(a.chests?.length ?? 0, u) ?? [])
        (a.chests ??= []).includes(m) || a.chests.push(m);
      Le(a);
    }
    I = a;
  }
  function _(i) {
    const l = JSON.stringify(i);
    if (!ee(fe, l)) return !1;
    N = l;
    for (const a of A.keys()) ee(be + a, "");
    return A.clear(), !0;
  }
  function B() {
    j.abort(), j = new AbortController(), R.clear();
  }
  function ve(i, l = !1) {
    const { night: a, result: u } = i, { id: m } = u, C = be + m;
    R.set(m, i), M(), We(j.signal, () => {
      if (!T() || R.get(m) !== i || (re(), R.get(m) !== i)) return;
      if (R.delete(m), ne(C) === null || i.hadSave && ne(fe) === null) {
        ee(C, ""), M();
        return;
      }
      const G = structuredClone(I), q = Y(G, a, u);
      if (!q) {
        A.has(m) ? _(I) : ee(C, ""), M();
        return;
      }
      Le(G), I = G;
      const te = _(G);
      te ? ee(C, "") : A.set(m, i), l ? M() : me(m, { row: q, career: G, local: !0, saved: te });
    }).catch(() => {
      R.get(m) === i && (R.delete(m), M());
    });
  }
  function we() {
    re();
    const i = [];
    for (const l of He()) {
      try {
        const a = JSON.parse(ne(l));
        if (a && Ke(a) && l === be + a.result.id && !(a.hadSave && N === null)) {
          i.push(a);
          continue;
        }
      } catch {
      }
      ee(l, "");
    }
    for (const l of i.sort((a, u) => a.result.at - u.result.at))
      ve({ ...l, status: "saving" }, !0);
  }
  async function xe(i, l = !1) {
    const a = d.get(i);
    if (!a || a.status === "saving" || !S) return !1;
    a.status = "saving", W(), M();
    try {
      const u = await V(a.op, a.fields);
      if (d.get(i) !== a || !u) return !1;
      const m = u.id === i ? u : S.career.history.find((C) => C.id === i);
      if (!m) throw Error("Waiting for the match receipt.");
      return d.delete(i), W(), me(i, { row: m, career: S.career, local: !1, saved: !0 }), !0;
    } catch (u) {
      if (d.get(i) !== a) return !1;
      throw a.status = "failed", M(), l && setTimeout(() => {
        d.get(i) === a && a.status === "failed" && xe(i).catch(() => {
        });
      }, 3500), u;
    }
  }
  function se(i, l, a) {
    if (!l?.id || !T() || !S && s) return;
    const u = i === "night", { id: m, hero: C, site: G, mode: q, place: te, kills: ce, outs: e, score: o, powers: r, points: b, saves: g } = l;
    if (w.has(m) || d.has(m) || R.has(m)) return;
    const h = {
      id: m,
      hero: C,
      at: l.at || Date.now(),
      won: l.won === !0,
      ...u ? { points: b || 0, saves: g || 0 } : { site: G, mode: q, ...te ? { place: te } : {}, kills: ce, outs: e, score: o, powers: r }
    };
    u && (pe = Re()), S || re();
    const k = structuredClone(S?.career ?? I);
    if (S) {
      const le = u ? Be(k, h) : Fe(k, h), de = { result: h, ...a ? { collection: a } : {} };
      return d.set(m, { op: i, fields: de, status: "pending" }), xe(m, !0).catch(() => {
      }), { row: le, career: k, local: !1, saved: !1 };
    }
    const y = { night: u, result: h, hadSave: !!N }, U = Ke(y) && ot();
    if (U && He().length < nt) {
      const le = structuredClone(k);
      for (const Ne of R.values()) Y(le, Ne.night, Ne.result);
      const de = Y(le, u, h);
      if (!de) return;
      if (ee(be + m, JSON.stringify(y)))
        return ve({ ...y, status: "saving" }), { row: de, career: le, local: !0, saved: !0 };
    }
    const X = Y(k, u, h);
    if (!X) return;
    Le(k), I = k;
    const ye = { row: X, career: k, local: !0, saved: !U && _(I) };
    return ye.saved || A.set(m, { night: u, result: h }), me(m, ye), structuredClone(ye);
  }
  function Oe() {
    const i = v, l = () => i === v && T();
    let a = Ce();
    return {
      current: l,
      record: (u) => l() ? se("record", u) : void 0,
      hasNightUnlock: (u, m) => l() && !!S?.career.collection?.[u]?.includes(m),
      earnNightUnlock(u, m) {
        !l() || !S || !Object.hasOwn(a, u) || (a = Ct(a, { ...Ce(), [u]: [m] }) || a);
      },
      recordNight(u) {
        if (!l()) return;
        const m = a;
        return a = Ce(), se("night", u, m);
      }
    };
  }
  async function ke(i, l) {
    if (!T()) return !1;
    if (S) return !!await V(i, l);
    if (s) throw Error("Wait for your profile or continue as a guest.");
    const a = v;
    return We(j.signal, () => a !== v || !T() ? !1 : ae(i, l));
  }
  function ae(i, l) {
    re();
    const a = structuredClone(I);
    if (i === "knife" && ht(l.knife, a)) a.knife = l.knife;
    else if (i === "equip" && lt(
      a,
      ct(
        l.badge,
        n.map((u) => ({ name: u }))
      )
    ))
      a.badge = l.badge;
    else if (i !== "openChest" || !gt(a, l.index))
      throw Error("That reward is unavailable.");
    if (!_(a)) throw Error("Couldn’t save changes on this device.");
    return I = a, M(), !0;
  }
  function Me(i) {
    return i ? xe(i) : (O && oe(ne(Se) || "", "restoring"), s ? (S || (P = "restoring", M()), V("get")) : (P = "guest", M(), Promise.resolve(!1)));
  }
  function Ee() {
    if (P !== "offline" && P !== "restoring" && P !== "expired") return;
    const i = !!s;
    oe("", "guest"), O = i;
  }
  window.addEventListener("storage", (i) => {
    (i.key === Se || i.key === null) && T(), (i.key === fe || i.key === null) && (re(), S || M()), (i.key === null || i.key === "seek17-night-scenes" || i.key.startsWith("seek17-take-")) && (pe = Re(), M());
  }), window.addEventListener("online", () => {
    s && P === "offline" && V("get").catch(() => {
    });
  });
  const Ae = s ? V("get").catch(() => !1) : Promise.resolve(!0);
  return s || we(), {
    snapshot: L,
    subscribe: Pe,
    request: V,
    ready: Ae,
    retry: Me,
    continueAsGuest: Ee,
    bindGame: Oe,
    cosmetic: ke,
    record: se,
    hasSession: () => !!s,
    suspended: () => O,
    epoch: () => v
  };
}
const $e = "https://danville-people-17.nicholasfox05.workers.dev".replace(/\/$/, ""), Ve = [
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
], Xe = [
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
], Ye = { seek: "Sears & Seek", gun: "Gun Game", royale: "Battle Royale" }, E = (t) => document.getElementById(t), K = !!E("menu") && !!E("party"), Q = !!E("app18"), it = new URLSearchParams(location.search).get("v18") === "1";
function Et(t) {
  const n = t.connectGame();
  let c;
  const p = n.subscribe(() => {
    c?.onProfile?.(), K && window.dispatchEvent(new Event("seek-social"));
  });
  return window.addEventListener("pagehide", p, { once: !0 }), {
    ...n,
    startNight() {
    },
    lobby() {
    },
    town(f) {
      return c = f, {
        session: () => {
        },
        profile: n.name,
        accountId: n.roomUser,
        career: () => n.snapshot().career,
        setKnife: n.setKnife,
        openChest: n.openChest,
        equip: n.equip
      };
    },
    join(f, d, w) {
      w(f);
    }
  };
}
function At() {
  const t = {}, n = document.createElement("div");
  n.id = "people17", document.body.append(n);
  const c = n.attachShadow({ mode: "open" });
  c.innerHTML = "<style>" + ut + '</style><dialog aria-labelledby="heading"><header><div><small>ESCAPE FROM DANVILLE</small><h1 id="heading">Players</h1></div><button type="button" aria-label="Close" data-act="close">×</button></header><main></main><output role="status"></output><a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></dialog>';
  const p = document.createElement("button");
  p.id = "alert17", p.hidden = !0, p.onclick = () => l(), c.append(p);
  const f = (e) => c.querySelector(e), d = f("dialog"), w = f("main"), z = f("output");
  let s, O, P = "", S, N, I = "friends", A = !1, R = "", j, F = !1;
  const v = Pt(
    $e,
    Ve,
    (e) => {
      N = e;
    },
    () => {
      N = "", J = "", R = "";
    }
  ), { request: x, ready: $ } = v;
  let J = new URLSearchParams(location.search).get("friend")?.toUpperCase();
  /^[A-F0-9]{10}$/.test(J) || (J = "");
  let pe;
  const D = (e) => {
    clearTimeout(pe), z.textContent = e, e && (pe = setTimeout(() => z.textContent = "", 6500));
  }, H = () => s?.name, L = (e, o, r = "", b = "") => '<button type="button" data-act="' + e + '" data-id="' + r + '" class="' + b + '">' + o + "</button>", M = (e) => '<img alt="" src="' + (Q ? "/preview-16/" : "./") + (Xe[Ge(e)] || Xe[0]) + '-small.webp">', Pe = (e, o, r = "", b = 12) => '<input autocomplete="off" name="' + e + '" aria-label="' + o + '" placeholder="' + o + '" required maxlength="' + b + '" value="' + r + '">', oe = (e = "") => Pe("handle", "Player name", e), T = () => s?.contacts || [], he = (e) => Ye[e.inviteMode || e.room.split(":")[0]] || "Danville party", W = () => {
    if (Q) return t.getParty?.()?.inviteCode || "";
    if (K) {
      const g = E("party").dataset.invite;
      return g ? "seek:" + g : "";
    }
    const e = O?.getRoom()?.code;
    if (!e) return "";
    const o = O.url(e), r = new URL(o), b = r.searchParams.get("town") || "local";
    return [r.searchParams.get("mode") === "gun" ? "gun" : "royale", b, e].join(":");
  }, ge = (e) => ({ other: e.id, room: e.room, expires: e.expires }), ie = "efd:pendingInvite:18";
  function V() {
    if (!(!s || Q || !W()))
      try {
        const e = JSON.parse(sessionStorage.getItem(ie));
        if (e?.owner !== s.id || e.room !== W()) return;
        sessionStorage.removeItem(ie), x("dismiss", ge(e)).catch(() => {
        });
      } catch {
      }
  }
  async function me(e) {
    if (F) return !1;
    if (!Z(e)) throw Error("That invite expired. Ask for another.");
    const [o, r, b] = e.room.split(":"), g = o === "party" ? t.joinParty : t.joinLegacy;
    if (g) {
      const k = v.epoch();
      F = !0;
      try {
        if (D("Checking the invitation…"), !await x("get") || v.epoch() !== k) return !1;
        if (!T().some(
          (X) => X.id === e.id && X.room === e.room && X.expires === e.expires && Z(X)
        ))
          throw Error("That invitation is no longer available.");
        return d.close(), !await g(o === "party" ? r : e.room, e) || v.epoch() !== k ? !1 : (await x("dismiss", ge(e)), !0);
      } finally {
        F = !1;
      }
    }
    if (o === "party") throw Error("Open the new lobby to join this party.");
    const h = new URL(o === "seek" ? "/seek/" : "/", location.origin);
    o !== "seek" && (h.searchParams.set("mode", o), r !== "local" && h.searchParams.set("town", r), h.searchParams.set("server", "hosted")), h.hash = "room=" + (b || r), h.searchParams.set("join", "1");
    try {
      sessionStorage.setItem("efd:join17", h.hash);
    } catch {
    }
    try {
      sessionStorage.setItem(
        ie,
        JSON.stringify({ owner: s.id, id: e.id, room: e.room, expires: e.expires })
      );
    } catch {
    }
    return location.assign(h.href), !1;
  }
  function Y() {
    if (Q) return;
    V(), K && window.dispatchEvent(new Event("seek-social"));
    const e = T().filter((k) => Z(k) || k.kind === "incoming"), o = e.length, r = f("#alert17"), b = K ? !E("menu").hidden : document.body.dataset.view === "lobby";
    if (o && b && !d.open && !E("party")?.open && (!E("overlay") || E("overlay").hidden)) {
      const k = e.find(Z) || e[0];
      r.textContent = Z(k) ? k.name + " invited you to " + he(k) + "   ›" : k.name + " sent you a friend request   ›", r.hidden = !1;
    } else r.hidden = !0;
    const g = s ? s.name : "Profile & friends", h = E(K ? "nightProfile" : "social");
    if (h)
      if (h.hidden = !1, h.title = g + " · Friends" + (o ? " (" + o + " new)" : ""), K) {
        h.textContent = (s ? g + " · Friends" : g) + (o ? "  • " + o : "");
        const k = E("invite17");
        k && ((k.querySelector("span") || k).textContent = o ? "Friends (" + o + ")" : s ? "Invite friends" : "Sign in");
      } else
        E("socialName").textContent = s ? g : "Friends", E("friendCount").hidden = !o, E("friendCount").textContent = o || "";
  }
  function re(e) {
    const o = s, r = j;
    j = e, s = j.profile;
    const b = s && !o, g = b || o?.id !== s?.id || s?.name !== o?.name || s?.hero !== o?.hero || JSON.stringify(s?.career) !== JSON.stringify(o?.career);
    if (b && O?.canPlay?.() && !O.getRoom?.() && O.choose(Ge(s.hero)), Y(), g && O?.onProfile?.(), d.open) {
      const h = g || o?.visible !== s?.visible || o?.invites !== s?.invites || o?.linked !== s?.linked;
      o?.id !== s?.id || r?.status !== j.status || I === "profile" && h && !f('form[data-op="save"][data-dirty]') || I === "collection" && JSON.stringify(r?.collections) !== JSON.stringify(j.collections) ? i() : ae(), Ae();
    }
  }
  v.subscribe(re), w.addEventListener("input", (e) => {
    const o = e.target.closest('form[data-op="save"]');
    o && (o.dataset.dirty = "true");
  });
  function _(e) {
    D(
      e.name === "TypeError" || e.name === "TimeoutError" ? "Can’t reach profiles. Please retry." : e.message
    );
  }
  async function B(e, o = {}, r = "") {
    if (A) return !1;
    A = !0, D(""), d.setAttribute("aria-busy", "true");
    try {
      return await x(e, o) ? (e === "google" && (I = J ? "friends" : "profile"), e === "add" && (J = ""), d.open && i(), D(r), !0) : !1;
    } catch (b) {
      return _(b), !1;
    } finally {
      A = !1, d.removeAttribute("aria-busy");
    }
  }
  async function ve() {
    if (!(!P || s?.linked || !f(".google"))) {
      S || (S = new Promise((e, o) => {
        const r = document.createElement("script");
        r.src = "https://accounts.google.com/gsi/client", r.onload = e, r.onerror = o, document.head.append(r);
      }));
      try {
        if (await S, !f(".google")) return;
        const e = [...crypto.getRandomValues(new Uint8Array(24))].map((r) => r.toString(16).padStart(2, "0")).join(""), o = v.epoch();
        window.google.accounts.id.initialize({
          client_id: P,
          nonce: e,
          auto_select: !1,
          callback: ({ credential: r }) => {
            v.epoch() === o && d.open && B(
              "google",
              { credential: r, nonce: e },
              s ? "Google account connected." : "Signed in. Choose your player name."
            );
          }
        }), window.google.accounts.id.renderButton(f(".google"), {
          theme: "outline",
          size: "large",
          shape: "rectangular",
          width: 245,
          text: s ? "continue_with" : "signin_with"
        });
      } catch {
        S = null, D("Google couldn’t load. You can use a private key.");
      }
    }
  }
  const we = () => s?.linked ? "<p>Google account connected</p>" : '<div class="google"></div>';
  function xe() {
    const e = s.career, o = Ie(e.xp), r = (g) => [g?.friends, g?.bots].reduce((h, k) => [h[0] + (k?.matches || 0), h[1] + (k?.wins || 0)], [0, 0]), b = (g, [h, k], y = "wins") => "<div><strong>" + k + " <small>" + y + "</small></strong><span>" + g + "</span><small>" + h + " played</small></div>";
    return '<div class="stats">' + b("Sears & Seek", [e.night?.matches || 0, e.night?.wins || 0], "escapes") + b("Battle Royale", r(e.royale)) + b("Gun Game", r(e.modes)) + '</div><div class="xp"><b>Level ' + o.level + "</b><span>" + e.xp.toLocaleString() + ' XP total</span></div><progress value="' + o.percent + '" max="100"></progress><form data-op="save"><label>Player name and favorite runner</label><div class="row">' + oe(s.name) + '<select aria-label="Favorite runner" name="hero">' + (Te(s.hero) ? "" : '<option value="keep" selected>Keep saved favorite (paused)</option>') + Ve.map(
      (g, h) => Te(h) ? '<option value="' + h + '" ' + (s.hero === h ? "selected" : "") + ">" + g + "</option>" : ""
    ).join("") + '</select></div><div class="settings"><label><input type="checkbox" name="visible" ' + (s.visible ? "checked" : "") + '> Show online status</label><label><input type="checkbox" name="invites" ' + (s.invites ? "checked" : "") + '> Allow friend invites</label></div><div class="row"><button class="yes">Save changes</button>' + (t.openCareer ? L("career", "View career") : "") + '</div></form><div class="account">' + (P && !s.linked ? "<p>Connect Google to sign in to this profile.</p>" : "") + we() + L("logout", "Sign out") + "</div>";
  }
  function se() {
    const e = W();
    if (!e)
      return K && E("party").open ? "Choose Create room, then Invite friends." : L("room", Q || K ? "With friends" : "Create a room") + "  Start a room to send invites.";
    const o = t.getParty?.();
    return o && !t.canInvite?.() ? o.members.length >= o.cap ? "Party full. A seat must open before you can invite someone." : "Invite friends when your party is back in the room." : "Invite friends to " + (Ye[o?.mode || e.split(":")[0]] || "your party") + ". Invites last two minutes.";
  }
  function Oe() {
    return '<div class="tip">' + se() + '</div><form class="row" data-op="add">' + Pe("other", "Enter friend code", J, 12) + '<button class="yes">Add friend</button></form><div class="list"></div>';
  }
  function ke(e) {
    return !!e.sentRoom && e.sentRoom === W() && e.sentExpires > Date.now();
  }
  function ae(e = !1) {
    const o = f(".list");
    if (!o || !s || !d.open) return;
    const r = t.getParty?.()?.members.map((y) => y.account) || [], b = W() && (!Q || t.canInvite?.()), g = JSON.stringify([W(), r, se(), T().map((y) => [y, Z(y), ke(y)])]);
    if (R === g && !e) return;
    R = g, f(".tip").innerHTML = se();
    const h = c.activeElement?.dataset, k = (y) => Z(y) ? 0 : y.kind === "incoming" ? 1 : y.kind === "friend" ? y.online ? 2 : 3 : y.kind === "sent" ? 4 : 5;
    o.innerHTML = [...T()].sort((y, U) => k(y) - k(U) || y.name.localeCompare(U.name)).map((y) => {
      const U = (Ne, rt, st = "") => L(Ne, rt, y.id, st), X = y.kind === "friend", ye = Z(y), le = ye ? he(y) + " · Until " + new Date(y.expires).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : r.includes(y.id) ? "In your party" : ke(y) ? "Invite sent" : X ? y.online ? "Online" : "Offline" : { incoming: "Friend request", sent: "Request sent", block: "Blocked" }[y.kind];
      let de = ye ? U("join", "Join now", "yes") + U("dismiss", "Dismiss") : y.kind === "incoming" ? U("accept", "Accept", "yes") + U("remove", "Decline") : y.kind === "sent" ? U("remove", "Cancel") : y.kind === "block" ? U("unblock", "Unblock") : b && !r.includes(y.id) && !ke(y) ? U("invite", "Invite", "yes") : "";
      return (X || y.kind === "incoming") && (de += '<details><summary aria-label="Manage ' + y.name + '">•••</summary><div>' + (X ? U("remove", "Remove") : "") + U("block", "Block") + "</div></details>"), "<article>" + M(y.hero) + '<div class="person"><b>' + y.name + '</b><span class="' + (y.online ? "on" : "") + '">' + le + "</span></div>" + de + "</article>";
    }).join("") || '<p class="empty">Copy your code above and send it to a friend. Accept their request here to play together.</p>', h?.act && h.id && f('[data-act="' + h.act + '"][data-id="' + h.id + '"]')?.focus({ preventScroll: !0 });
  }
  function Me() {
    const { device: e, account: o } = j.collections, r = St(e, o), b = r.tapes.length + r.outtakes.length, g = (h, k, y) => '<article><div class="person"><b>' + h + "</b><span>" + e[k].length + " on this device</span></div><strong>" + o[k].length + " / " + y + "</strong></article>";
    return "<h2>Sears &amp; Seek</h2><p>Saved to " + s.name + " across devices</p>" + g("Night tapes", "tapes", 6) + g("Outtakes", "outtakes", 5) + (b ? "<p>Import " + b + " more " + (b === 1 ? "unlock" : "unlocks") + " from this device? On a shared computer, check that these belong to you. Only unlock IDs are copied. No audio or guest XP leaves this device.</p>" + L("import", "Import to " + s.name, "", "yes") : "<p>All unlocks on this device are in your account. New ones are saved when you finish a night.</p>");
  }
  function Ee() {
    return j.status === "restoring" ? '<p role="status">Restoring your profile…</p>' + L("guest", "Continue as guest") : j.status === "offline" ? '<p>Your account is offline. Your saved progress is safe.</p><div class="row">' + L("retry", "Retry", "", "yes") + L("guest", "Continue as guest") + "</div>" : "";
  }
  function Ae() {
    const e = f(".pending");
    if (!e) return;
    const o = j.pending.find((b) => b.status === "failed"), r = j.pending.length ? o ? "<span>Match XP is waiting to sync.</span>" + L("retry-match", "Retry save", "", "yes") : "<span>Saving match XP…</span>" : "";
    e.innerHTML !== r && (e.innerHTML = r);
  }
  function i() {
    if (D(""), f("h1").textContent = s ? s.name : "Profile & friends", N) {
      w.innerHTML = "<h2>Save your private sign-in key</h2><p>Use this key to sign in on another device. Anyone with it can open your profile. This is the only time it’s shown.</p><code>" + N + '</code><div class="row">' + L("key", "Copy private key") + L("saved", "I saved it", "", "yes") + "</div>";
      return;
    }
    if (Ee()) {
      w.innerHTML = Ee();
      return;
    }
    if (!s) {
      w.innerHTML = (j.status === "expired" ? '<p role="status">Your session expired. Sign in again or continue as a guest.</p>' + L("guest", "Continue as guest") : "") + (v.suspended() ? L("retry", "Retry saved sign-in") : "") + "<p>Keep your level, unlocks and friends across all three games. Guest progress stays on this device.</p>" + we() + '<form data-op="create"><label>Create a profile with a private key</label><div class="row">' + oe() + '<button class="yes">Create profile</button></div><small>2–12 letters, numbers, underscores or dashes</small></form><form data-op="login"><label>Already have a key?</label><div class="row"><input name="recovery" type="password" placeholder="Private sign-in key" aria-label="Private sign-in key" required autocomplete="off" maxlength="64"><button>Sign in</button></div></form>', ve();
      return;
    }
    w.innerHTML = "<section>" + M(s.hero) + '<div class="person"><small>Friend code</small><b id="myCode">' + s.id + "</b></div>" + L("copy", "Copy code") + L("link", "Copy link") + "</section><nav>" + L("friends", "Friends", "", I === "friends" ? "active" : "") + L("profile", "My profile", "", I === "profile" ? "active" : "") + L("collection", "Night library", "", I === "collection" ? "active" : "") + '</nav><div class="pending" role="status"></div>' + (I === "profile" ? xe() : I === "collection" ? Me() : Oe()), Ae(), ve(), ae(!0);
  }
  function l(e = "friends") {
    I = e, p.hidden = !0, i(), d.open || d.showModal(), ae(!0), v.hasSession() && !A && x("get").then(() => {
      !f("#myCode") && s && !N && i();
    }).catch(_), !P && (I === "profile" || !s) && fetch($e + "/config").then((o) => o.json()).then((o) => {
      P = o.clientId, P && d.open && (s && I === "profile" && !s.linked && f(".google") && f(".google").setAttribute("aria-label", "Connect your Google account"), ve());
    }).catch(() => {
    });
  }
  d.addEventListener("cancel", (e) => {
    (N || A) && e.preventDefault();
  }), d.addEventListener("close", () => {
    d.open || (w.replaceChildren(), D(""));
  });
  for (const e of ["keydown", "keyup", "keypress", "mousedown", "pointerdown", "wheel"])
    d.addEventListener(e, (o) => o.stopPropagation());
  d.addEventListener("submit", (e) => {
    e.preventDefault();
    const o = new FormData(e.target), r = e.target.dataset.op;
    r === "login" && B(r, { recovery: o.get("recovery").trim().toLowerCase() }), r === "create" && B(r, {
      name: o.get("handle").trim(),
      hero: Ge(t.runner?.() ?? O?.runner?.() ?? 0)
    }), r === "add" && B(r, { other: o.get("other").toUpperCase().replace(/[\s-]/g, "") }, "Request sent."), r === "save" && B(
      r,
      {
        name: o.get("handle").trim(),
        hero: o.get("hero") === "keep" ? s.hero : Number(o.get("hero")),
        visible: o.has("visible"),
        invites: o.has("invites")
      },
      "Changes saved."
    );
  }), d.addEventListener("click", async (e) => {
    e.stopPropagation();
    const o = e.target.closest("button[data-act]");
    if (!o || A) return;
    const { act: r, id: b } = o.dataset;
    if (r === "close") {
      N ? D("Save your sign-in key before closing.") : d.close();
      return;
    }
    if (r === "saved") {
      N = "", i();
      return;
    }
    if (r === "profile" || r === "friends" || r === "collection") {
      l(r), f(".active")?.focus({ preventScroll: !0 });
      return;
    }
    if (["copy", "key", "link"].includes(r)) {
      try {
        const g = Q ? location.pathname : "/";
        await navigator.clipboard.writeText(
          r === "key" ? N : r === "link" ? location.origin + g + "?friend=" + s.id : s.id
        ), D(
          r === "key" ? "Private key copied. Store it somewhere safe." : r === "link" ? "Friend link copied." : "Friend code copied."
        );
      } catch {
        D("Select the code and copy it manually.");
      }
      return;
    }
    if (r === "retry") {
      v.retry().catch(_);
      return;
    }
    if (r === "retry-match") {
      const g = j.pending.find((h) => h.status === "failed");
      g && v.retry(g.id).catch(_);
      return;
    }
    if (r === "guest") {
      v.continueAsGuest(), d.close();
      return;
    }
    if (r === "career") {
      d.close(), t.openCareer?.();
      return;
    }
    if (r === "import") {
      o.dataset.confirm ? await B("collection", { collection: j.collections.device }, "Unlocks saved to your account.") : (o.dataset.confirm = "1", o.textContent = "Confirm import", D("Save these unlocks to " + s.name + " (" + s.id + ")?"));
      return;
    }
    if (r === "room") {
      d.close(), Q ? t.openParty?.() : K ? E("friends").click() : E("invite").click();
      return;
    }
    if (r === "join") {
      const g = T().find((h) => h.id === b);
      if (!Q && W() && o.textContent !== "Leave & join") {
        o.textContent = "Leave & join", D("This will leave your current room. Click again to switch.");
        return;
      }
      g && me(g).catch((h) => {
        d.open || l(), _(h);
      });
      return;
    }
    if (["remove", "block"].includes(r) && T().find((g) => g.id === b)?.kind === "friend" && !o.dataset.confirm) {
      o.dataset.confirm = "1", o.textContent = "Confirm";
      return;
    }
    if (r === "invite") {
      try {
        await C(b, W(), t.getParty?.()?.mode) && D("Invite sent. They have two minutes to join.");
      } catch (g) {
        _(g);
      }
      return;
    }
    if (r === "dismiss") {
      const g = T().find((h) => h.id === b);
      g && await B(r, ge(g), "Invite dismissed.");
      return;
    }
    await B(r, { other: b }, r === "accept" ? "Friend added." : "");
  });
  const a = () => {
    v.hasSession() && !A && !document.hidden && x("get").catch((e) => {
      d.open && _(e);
    });
  };
  let u = Date.now();
  setInterval(() => {
    const e = K && E("party")?.dataset.invite || t.getParty?.() || d.open && I === "friends";
    Date.now() - u >= (e ? 2500 : 9700) && (u = Date.now(), a()), d.open && ae();
  }, 1250), document.addEventListener("visibilitychange", a);
  const m = /* @__PURE__ */ new Set();
  async function C(e, o, r) {
    if (!s) throw Error("Sign in to invite friends.");
    const b = T().find((h) => h.id === e), g = /^[A-HJ-NP-Z2-9]{8}$/.test(o) ? "party:" + o : o;
    if (b?.kind !== "friend") throw Error("Add this player as a friend first.");
    if (!g || Q && (g !== W() || !t.canInvite?.()))
      throw Error("Open a room with an available seat.");
    if (t.getParty?.()?.members.some((h) => h.account === e)) throw Error("Already in your party.");
    if (m.has(e) || g === b.sentRoom && b.sentExpires > Date.now())
      throw Error("Invite already sent.");
    m.add(e);
    try {
      return !!await x("invite", { other: e, room: g, mode: r });
    } finally {
      m.delete(e);
    }
  }
  let G;
  const q = {
    open: l,
    close() {
      return N || A ? !1 : (d.open && d.close(), !0);
    },
    ready: $,
    name: H,
    hasSession: v.hasSession,
    snapshot: v.snapshot,
    subscribe: v.subscribe,
    configure(e) {
      Object.assign(t, e), ae();
    },
    continueAsGuest: v.continueAsGuest,
    retry: v.retry,
    setKnife: (e) => v.cosmetic("knife", { knife: e }),
    openChest: (e) => v.cosmetic("openChest", { index: e }),
    equip: (e) => v.cosmetic("equip", { badge: e }),
    invite: C,
    async joinInvite(e) {
      const o = T().find((r) => r.id === e);
      if (!o) throw Error("Invite unavailable.");
      return me(o);
    },
    async dismissInvite(e) {
      const o = T().find((r) => r.id === e);
      return !o || !Z(o) ? !1 : !!await x("dismiss", ge(o));
    },
    roomUser: () => s?.id,
    relation: (e) => e === s?.id ? "self" : T().find((o) => o.id === e)?.kind,
    async roomFriend(e) {
      const o = T().find((r) => r.id === e)?.kind;
      if (!(o && o !== "incoming")) {
        if (A) throw Error("Please finish your profile change first.");
        A = !0;
        try {
          await x(o === "incoming" ? "accept" : "add", { other: e });
        } catch (r) {
          throw await x("get").catch(() => {
          }), r;
        } finally {
          A = !1;
        }
      }
    },
    async roomTicket() {
      if (s)
        return await x("roomTicket") || void 0;
    },
    connectGame() {
      const e = v.bindGame(), o = (r) => async (...b) => e.current() ? r(...b) : !1;
      return {
        ...e,
        name: H,
        ready: $,
        open: l,
        hasSession: v.hasSession,
        roomUser: q.roomUser,
        roomTicket: o(q.roomTicket),
        roomFriend: o(q.roomFriend),
        relation: q.relation,
        snapshot: v.snapshot,
        subscribe: v.subscribe,
        setKnife: o(q.setKnife),
        openChest: o(q.openChest),
        equip: o(q.equip)
      };
    },
    startNight() {
      G = v.bindGame(), d.open && !N && d.close();
    },
    earnNightUnlock(e, o) {
      (G ??= v.bindGame()).earnNightUnlock(e, o);
    },
    record: (e) => v.record("record", e),
    recordNight(e) {
      const o = G || v.bindGame();
      return G = null, o.recordNight(e);
    },
    lobby(e) {
      e && V(), E("direct17") && (E("direct17").hidden = !e || !s);
    },
    town(e) {
      const o = document.createElement("button");
      return o.id = "direct17", o.className = "edge", o.hidden = !0, o.textContent = "Invite friends", o.onclick = () => l(), o.style.cssText = "width:100%;margin-top:7px;padding-block:6px", E("actions").after(o), O = e, E("social").onclick = () => l(), Y(), {
        session: () => {
        },
        profile: H,
        accountId: () => s?.id,
        career: () => s && structuredClone(s.career),
        setKnife: (r) => B("knife", { knife: r }),
        openChest: (r) => B("openChest", { index: r }),
        equip: (r) => B("equip", { badge: r })
      };
    },
    join(e, o, r) {
      try {
        if (new URLSearchParams(location.search).get("join") === "1" && sessionStorage.getItem("efd:join17") === "#room=" + e) {
          sessionStorage.removeItem("efd:join17"), $.then(() => o(e));
          return;
        }
      } catch {
      }
      r(e);
    }
  };
  if (K) {
    const e = document.createElement("button");
    e.id = "nightProfile", e.setAttribute("aria-label", "Friends and profile"), e.onclick = () => l(), E("mute").before(e), Y();
  }
  const te = K ? E("menu") : document.body;
  new MutationObserver(() => {
    s && Y();
  }).observe(te, { attributes: !0, attributeFilter: [K ? "hidden" : "data-view"] }), K && new MutationObserver(V).observe(E("party"), {
    attributes: !0,
    attributeFilter: ["data-invite"]
  });
  const ce = new URLSearchParams(location.search);
  return J && !it && !["join", "room", "party"].some((e) => ce.has(e)) && !location.hash && $.then(() => l()), q;
}
const Qe = it && window.frameElement ? window.parent.danville17 : null;
window.danville17 = Qe?.connectGame ? Et(Qe) : At();
