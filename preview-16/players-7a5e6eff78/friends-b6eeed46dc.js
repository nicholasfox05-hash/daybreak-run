function ae(e, o = !1) {
  let t = o ? 100 : 140, a = 1;
  const n = o ? 50 : 30, s = o ? 10 : 300;
  for (; e >= t && a < s; )
    e -= t, t = o ? t + n : Math.min(t + n, 1610), a++;
  const r = a === s;
  return { level: a, need: t, current: r ? t : e, max: r, percent: r ? 100 : Math.floor(100 * e / t) };
}
const se = ":host{all:initial;--a: #ff915a;--b: #223343;--t: #abc0cf}*{box-sizing:border-box}dialog{color:#f6f9fb;background:radial-gradient(ellipse at 100% 0,#203440,transparent 60%),#0d1924;border:1px solid #38505f;border-radius:16px;width:min(512px,95vw);max-width:95vw;padding:clamp(15px,3.6vw,28px);max-height:92dvh;box-shadow:0 32px 110px #0009;font:500 15px/1.4 system-ui,sans-serif;color-scheme:dark;overscroll-behavior:contain;scrollbar-width:thin;-webkit-user-select:text;user-select:text}dialog::backdrop{background:#040910c9;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}h1,h2,b,strong{font-weight:800;line-height:1.12}h1{margin:4px 0;font-size:clamp(23px,6vw,32px);letter-spacing:-.035em}h2{font-size:19px;margin:20px 0 0}p,.tip{color:#c8d7e1;font-size:14px;margin:16px 0}header,.row,article,section,nav,.account,.settings,.xp{display:flex;align-items:center;gap:9px}header,.xp,.account{justify-content:space-between}header{padding-bottom:14px;border-bottom:1px solid #ffffff1c}small{font-size:12px;color:var(--t);font-weight:600}header small{font-size:11px;color:var(--a);letter-spacing:.15em;font-weight:800}button,input,select{font:inherit;outline-offset:3px;color:inherit;background:var(--b);padding:10px 13px;border:1px solid transparent;border-radius:7px;min-width:0}button,summary{cursor:pointer;font-size:14px;font-weight:700;transition:background .15s}button{white-space:nowrap}button:hover,summary:hover{background:#365166}header button{font-size:25px;line-height:1;width:39px;padding:5px}button.yes{background:var(--a);color:#1d100a}button.yes:hover{background:#ffbb8b}input,select{background:#09131c;border-color:#425566;flex:1;font-size:15px}input::placeholder{color:#91a5b3}label{display:block;font-weight:600;font-size:14px;margin-bottom:7px}form+form,.account{border-top:1px solid #ffffff1e;margin-top:20px;padding-top:16px}form small{display:block;margin-top:7px}.account,.settings{flex-wrap:wrap}.settings{margin:16px 0;gap:8px 16px}.settings label{font-weight:500;cursor:pointer;color:#d6e0e8}input[type=checkbox]{margin-right:6px;accent-color:var(--a);vertical-align:middle}output{display:block;color:#ffd0ab;font-size:14px;min-height:20px;margin-top:10px}section{margin:14px 0 20px}img{border-radius:8px;object-fit:cover;object-position:center 24%;height:48px;width:48px;background:#243848}.person{display:grid;gap:2px;flex:1}.person span{font-size:12px;color:var(--t)}.person span.on{color:#7ff0c0}#myCode,code{font:700 16px monospace;letter-spacing:.06em}code{overflow-wrap:anywhere;display:block;padding:16px;background:#09131c;border-radius:8px;margin-bottom:20px;color:#ffe2cd}nav{gap:0;border-bottom:1px solid #ffffff22}nav button{flex:1;background:none;border-radius:0;color:var(--t);border-bottom:2px solid transparent}nav button.active{border-color:var(--a);color:var(--a)}.list{margin-top:14px}article{padding:10px 0;border-bottom:1px solid #ffffff16;flex-wrap:wrap}article img{width:40px;height:40px}article button,section button{font-size:13px;padding:9px 11px}summary{list-style:none;padding:8px;border-radius:5px}details[open]{flex-basis:100%;display:flex;justify-content:end}.empty{color:var(--t);margin:20px 0 0;padding:14px;border:1px dashed #ffffff26;border-radius:8px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:18px 0}.stats>div{background:#243643a1;border-radius:8px;padding:11px;display:grid;gap:5px}strong{font-size:22px;color:#fff}.stats span{font-size:13px;font-weight:700}.xp{font-size:13px;color:#d9e9f3}progress{width:100%;accent-color:var(--a);margin:6px 0 14px;height:10px}.google:not(:empty){margin:10px 0 16px}.account .google,.account p{margin:0}@media(max-width:460px){section{flex-wrap:wrap}section img{display:none}article button,section button{padding:8px;font-size:12px}article img{width:30px;height:34px}#myCode{font-size:14px}.stats>div{padding:7px}input,select,button{padding:9px 7px;font-size:13px}.stats span,.stats small{font-size:11px}.row{gap:5px}}#alert17{position:fixed;top:clamp(60px,10vh,100px);right:3vw;max-width:90vw;z-index:60;box-shadow:0 8px 28px #0005;background:#132431;color:#fff;border:1px solid #ff915a;border-left:4px solid #ff915a;font:600 14px/1.5 system-ui;padding:12px 16px}#alert17:hover{background:#264255}@media(max-width:440px){section{gap:5px}section button{padding:7px 5px;font-size:11px}}a{font-size:12px;color:var(--t);text-underline-offset:3px}a:hover{color:#fff}.google iframe{color-scheme:light}.google:not(:empty){width:max-content;max-width:100%;margin-inline:auto}", Q = "https://danville-people-17.nicholasfox05.workers.dev", F = "efd:session:17", le = [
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
], K = [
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
], D = { seek: "Sears & Seek", gun: "Gun Game", royale: "Battle Royale" }, l = (e) => document.getElementById(e), h = !!l("menu") && !!l("party"), O = document.createElement("div");
O.id = "people17";
document.body.append(O);
const U = O.attachShadow({ mode: "open" });
U.innerHTML = "<style>" + se + '</style><dialog aria-labelledby="heading"><header><div><small>ESCAPE FROM DANVILLE</small><h1 id="heading">Players</h1></div><button type="button" aria-label="Close" data-act="close">×</button></header><main></main><output role="status"></output><a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></dialog>';
const E = document.createElement("button");
E.id = "alert17";
E.hidden = !0;
E.onclick = () => P();
U.append(E);
const f = (e) => U.querySelector(e), c = f("dialog"), T = f("main"), _ = f("output");
let i, g, S = "", M, u, x = "friends", y = !1, V = 0, d = "", $ = "", z = new URLSearchParams(location.search).get("friend")?.toUpperCase();
/^[A-F0-9]{10}$/.test(z) || (z = "");
try {
  d = localStorage.getItem(F) || "";
} catch {
}
let W;
const p = (e) => {
  clearTimeout(W), _.textContent = e, e && (W = setTimeout(() => _.textContent = "", 6500));
}, X = () => i?.name, b = (e, o, t = "", a = "") => '<button type="button" data-act="' + e + '" data-id="' + t + '" class="' + a + '">' + o + "</button>", Z = (e) => '<img alt="" src="./' + (K[e] || K[0]) + '-small.webp">', ee = (e, o, t = "", a = 12) => '<input autocomplete="off" name="' + e + '" aria-label="' + o + '" placeholder="' + o + '" required maxlength="' + a + '" value="' + t + '">', te = (e = "") => ee("handle", "Player name", e), j = () => i?.contacts || [], w = (e) => e.room && e.expires > Date.now(), A = () => {
  if (h) {
    const n = l("party").dataset.invite;
    return n ? "seek:" + n : "";
  }
  const e = g?.getRoom()?.code;
  if (!e) return "";
  const o = g.url(e), t = new URL(o), a = t.searchParams.get("town") || "local";
  return [t.searchParams.get("mode") === "gun" ? "gun" : "royale", a, e].join(":");
}, ce = async (e) => {
  if (!w(e)) {
    p("That invite expired. Ask for another.");
    return;
  }
  const [o, t, a] = e.room.split(":"), n = new URL(o === "seek" ? "/seek/" : "/", location.origin);
  o !== "seek" && (n.searchParams.set("mode", o), t !== "local" && n.searchParams.set("town", t), n.searchParams.set("server", "hosted")), n.hash = "room=" + (a || t), n.searchParams.set("join", "1");
  try {
    sessionStorage.setItem("efd:join17", n.hash);
  } catch {
  }
  C("dismiss", { other: e.id }).catch(() => {
  }), location.assign(n.href);
};
function q(e) {
  d = e || "";
  try {
    e ? localStorage.setItem(F, e) : localStorage.removeItem(F);
  } catch {
    p("This browser cannot keep you signed in.");
  }
}
function k() {
  const e = j().filter((r) => w(r) || r.kind === "incoming"), o = e.length, t = f("#alert17"), a = h ? !l("menu").hidden : document.body.dataset.view === "lobby";
  if (o && a && !c.open && !l("party")?.open && (!l("overlay") || l("overlay").hidden)) {
    const r = e.find(w) || e[0];
    t.textContent = w(r) ? r.name + " invited you to " + D[r.room.split(":")[0]] + "   ›" : r.name + " sent you a friend request   ›", t.hidden = !1;
  } else t.hidden = !0;
  const n = i ? i.name : "Profile & friends", s = l(h ? "nightProfile" : "social");
  s && (s.hidden = !1, s.title = n + " · Friends" + (o ? " (" + o + " new)" : ""), h ? (s.textContent = (i ? n + " · Friends" : n) + (o ? "  • " + o : ""), l("invite17") && (l("invite17").textContent = o ? "Friends (" + o + ")" : "Invite friends")) : (l("socialName").textContent = i ? n : "Friends", l("friendCount").hidden = !o, l("friendCount").textContent = o || ""));
}
async function C(e, o = {}, t = !1) {
  const a = d, n = ++V, r = await (await fetch(Q + "/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ op: e, session: a, ...o }),
    signal: AbortSignal.timeout(1e4),
    keepalive: e === "record" || e === "night" || e === "logout" || e === "dismiss"
  })).json();
  if (!(a !== d || t && V !== n)) {
    if (r.error)
      throw r.error === "Sign in again." && (q(""), i = null, u = "", k(), g?.onProfile(), c.open && L()), Error(r.error);
    if (e === "logout")
      q(""), i = null, u = "", window.google?.accounts?.id.disableAutoSelect();
    else {
      const v = !i, I = v || JSON.stringify(i.career) !== JSON.stringify(r.career) || i.name !== r.name || i.hero !== r.hero;
      if (r.session && q(r.session), r.recovery && (u = r.recovery), delete r.recovery, delete r.session, i = r, I && !g?.getRoom() && g?.canPlay() && (v || e === "save") && g.choose(i.hero), t && !I)
        return k(), R(), !0;
    }
    return k(), g?.onProfile(), R(), !0;
  }
}
function B(e) {
  p(
    e.name === "TypeError" || e.name === "TimeoutError" ? "Can’t reach profiles. Please retry." : e.message
  );
}
async function m(e, o = {}, t = "") {
  if (y) return !1;
  y = !0, p(""), c.setAttribute("aria-busy", "true");
  try {
    return await C(e, o) ? (e === "google" && (x = z ? "friends" : "profile"), e === "add" && (z = ""), c.open && L(), p(t), !0) : !1;
  } catch (a) {
    return B(a), !1;
  } finally {
    y = !1, c.removeAttribute("aria-busy");
  }
}
async function G() {
  if (!(!S || i?.linked || !f(".google"))) {
    M || (M = new Promise((e, o) => {
      const t = document.createElement("script");
      t.src = "https://accounts.google.com/gsi/client", t.onload = e, t.onerror = o, document.head.append(t);
    }));
    try {
      if (await M, !f(".google")) return;
      const e = [...crypto.getRandomValues(new Uint8Array(24))].map((t) => t.toString(16).padStart(2, "0")).join(""), o = d;
      window.google.accounts.id.initialize({
        client_id: S,
        nonce: e,
        auto_select: !1,
        callback: ({ credential: t }) => {
          d === o && c.open && m(
            "google",
            { credential: t, nonce: e },
            o ? "Google account connected." : "Signed in. Choose your player name."
          );
        }
      }), window.google.accounts.id.renderButton(f(".google"), {
        theme: "outline",
        size: "large",
        shape: "rectangular",
        width: 245,
        text: i ? "continue_with" : "signin_with"
      });
    } catch {
      p("Google couldn’t load. You can use a private key.");
    }
  }
}
const oe = () => i?.linked ? "<p>Google account connected</p>" : '<div class="google"></div>';
function de() {
  const e = i.career, o = ae(e.xp), t = (n) => [n?.friends, n?.bots].reduce((s, r) => [s[0] + (r?.matches || 0), s[1] + (r?.wins || 0)], [0, 0]), a = (n, [s, r], v = "wins") => "<div><strong>" + r + " <small>" + v + "</small></strong><span>" + n + "</span><small>" + s + " played</small></div>";
  return '<div class="stats">' + a("Sears & Seek", [e.night?.matches || 0, e.night?.wins || 0], "escapes") + a("Battle Royale", t(e.royale)) + a("Gun Game", t(e.modes)) + '</div><div class="xp"><b>Level ' + o.level + "</b><span>" + e.xp.toLocaleString() + ' XP total</span></div><progress value="' + o.percent + '" max="100"></progress><form data-op="save"><label>Player name and favorite runner</label><div class="row">' + te(i.name) + '<select aria-label="Favorite runner" name="hero">' + le.map((n, s) => '<option value="' + s + '" ' + (i.hero === s ? "selected" : "") + ">" + n + "</option>").join("") + '</select></div><div class="settings"><label><input type="checkbox" name="visible" ' + (i.visible ? "checked" : "") + '> Show online status</label><label><input type="checkbox" name="invites" ' + (i.invites ? "checked" : "") + '> Allow friend invites</label></div><button class="yes">Save changes</button></form><div class="account">' + (S && !i.linked ? "<p>Connect Google to sign in to this profile.</p>" : "") + oe() + b("logout", "Sign out") + "</div>";
}
function pe() {
  const e = A();
  return '<div class="tip">' + (e ? "Invite friends to your " + D[e.split(":")[0]] + " room. Invites last two minutes." : h && l("party").open ? "Choose Create room, then Invite friends." : b("room", h ? "With friends" : "Create a room") + "  to invite friends.") + '</div><form class="row" data-op="add">' + ee("other", "Enter friend code", z, 12) + '<button class="yes">Add friend</button></form><div class="list"></div>';
}
function R(e = !1) {
  const o = f(".list");
  if (!o || !i || !c.open) return;
  const t = JSON.stringify([A(), j().map((n) => [n, w(n)])]);
  if ($ === t && !e) return;
  $ = t;
  const a = (n) => w(n) ? 0 : n.kind === "incoming" ? 1 : n.kind === "friend" ? n.online ? 2 : 3 : n.kind === "sent" ? 4 : 5;
  o.innerHTML = [...j()].sort((n, s) => a(n) - a(s) || n.name.localeCompare(s.name)).map((n) => {
    const s = (ne, ie, re = "") => b(ne, ie, n.id, re), r = n.kind === "friend", v = w(n), I = v ? D[n.room.split(":")[0]] + " invite" : r ? n.online ? "Online" : "Offline" : { incoming: "Friend request", sent: "Request sent", block: "Blocked" }[n.kind];
    let J = v ? s("join", "Join now", "yes") + s("dismiss", "Dismiss") : n.kind === "incoming" ? s("accept", "Accept", "yes") + s("remove", "Decline") : n.kind === "sent" ? s("remove", "Cancel") : n.kind === "block" ? s("unblock", "Unblock") : A() ? s("invite", "Invite", "yes") : "";
    return (r || n.kind === "incoming") && (J += '<details><summary aria-label="Manage ' + n.name + '">•••</summary><div>' + (r ? s("remove", "Remove") : "") + s("block", "Block") + "</div></details>"), "<article>" + Z(n.hero) + '<div class="person"><b>' + n.name + '</b><span class="' + (n.online ? "on" : "") + '">' + I + "</span></div>" + J + "</article>";
  }).join("") || '<p class="empty">Copy your code above and send it to a friend. Accept their request here to play together.</p>';
}
function L() {
  if (p(""), f("h1").textContent = i ? i.name : "Profile & friends", u) {
    T.innerHTML = "<h2>Save your private sign-in key</h2><p>Use this key to sign in on another device. Anyone with it can open your profile. This is the only time it’s shown.</p><code>" + u + '</code><div class="row">' + b("key", "Copy private key") + b("saved", "I saved it", "", "yes") + "</div>";
    return;
  }
  if (!i) {
    T.innerHTML = "<p>Keep your level, unlocks and friends across all three games. Guest progress stays on this device.</p>" + oe() + '<form data-op="create"><label>Create a profile with a private key</label><div class="row">' + te() + '<button class="yes">Create profile</button></div><small>2–12 letters, numbers, underscores or dashes</small></form><form data-op="login"><label>Already have a key?</label><div class="row"><input name="recovery" type="password" placeholder="Private sign-in key" aria-label="Private sign-in key" required autocomplete="off" maxlength="64"><button>Sign in</button></div></form>', G();
    return;
  }
  T.innerHTML = "<section>" + Z(i.hero) + '<div class="person"><small>Friend code</small><b id="myCode">' + i.id + "</b></div>" + b("copy", "Copy code") + b("link", "Copy link") + "</section><nav>" + b("friends", "Friends", "", x === "friends" ? "active" : "") + b("profile", "My profile", "", x === "profile" ? "active" : "") + "</nav>" + (x === "profile" ? de() : pe()), G(), R(!0);
}
function P(e = "friends") {
  x = e, E.hidden = !0, L(), c.open || c.showModal(), R(!0), d && !y && C("get", {}, !0).then(() => {
    !f("#myCode") && i && !u && L();
  }).catch(B), S || fetch(Q + "/config").then((o) => o.json()).then((o) => {
    S = o.clientId, S && c.open && (i && x === "profile" && !i.linked && f(".google") && f(".google").setAttribute("aria-label", "Connect your Google account"), G());
  }).catch(() => {
  });
}
c.addEventListener("cancel", (e) => {
  (u || y) && e.preventDefault();
});
c.addEventListener("close", () => {
  T.replaceChildren(), p("");
});
for (const e of ["keydown", "keyup", "keypress", "mousedown", "pointerdown", "wheel"])
  c.addEventListener(e, (o) => o.stopPropagation());
c.addEventListener("submit", (e) => {
  e.preventDefault();
  const o = new FormData(e.target), t = e.target.dataset.op;
  t === "login" && m(t, { recovery: o.get("recovery").trim().toLowerCase() }), t === "create" && m(t, { name: o.get("handle").trim(), hero: g?.runner() ?? 0 }), t === "add" && m(t, { other: o.get("other").toUpperCase().replace(/[\s-]/g, "") }, "Request sent."), t === "save" && m(
    t,
    {
      name: o.get("handle").trim(),
      hero: Number(o.get("hero")),
      visible: o.has("visible"),
      invites: o.has("invites")
    },
    "Changes saved."
  );
});
c.addEventListener("click", async (e) => {
  e.stopPropagation();
  const o = e.target.closest("button[data-act]");
  if (!o || y) return;
  const { act: t, id: a } = o.dataset;
  if (t === "close") {
    u ? p("Save your sign-in key before closing.") : c.close();
    return;
  }
  if (t === "saved") {
    u = "", L();
    return;
  }
  if (t === "profile" || t === "friends") {
    x = t, L();
    return;
  }
  if (["copy", "key", "link"].includes(t)) {
    try {
      await navigator.clipboard.writeText(
        t === "key" ? u : t === "link" ? location.origin + "/?friend=" + i.id : i.id
      ), p(
        t === "key" ? "Private key copied. Store it somewhere safe." : t === "link" ? "Friend link copied." : "Friend code copied."
      );
    } catch {
      p("Select the code and copy it manually.");
    }
    return;
  }
  if (t === "room") {
    c.close(), h ? l("friends").click() : l("invite").click();
    return;
  }
  if (t === "join") {
    const n = j().find((s) => s.id === a);
    if (A() && o.textContent !== "Leave & join") {
      o.textContent = "Leave & join", p("This will leave your current room. Click again to switch.");
      return;
    }
    n && await ce(n);
    return;
  }
  if (["remove", "block"].includes(t) && j().find((n) => n.id === a)?.kind === "friend" && !o.dataset.confirm) {
    o.dataset.confirm = "1", o.textContent = "Confirm";
    return;
  }
  if (t === "invite") {
    await m(t, { other: a, room: A() }, "Invite sent. They have two minutes to join.");
    return;
  }
  await m(t, { other: a }, t === "accept" ? "Friend added." : "");
});
const H = () => {
  d && !y && !document.hidden && C("get", {}, !0).catch((e) => {
    c.open && B(e);
  });
}, N = d ? C("get", {}, !0).catch(() => {
}) : Promise.resolve();
setInterval(H, 1e4);
document.addEventListener("visibilitychange", H);
window.addEventListener("storage", (e) => {
  (e.key === F || e.key === null) && (i = null, u = "", d = e.newValue || "", k(), g?.onProfile(), c.open && c.close(), H());
});
function Y(e, o) {
  if (!d || !o.id) return;
  const t = d;
  C(e, { result: o }).catch(
    () => setTimeout(() => {
      d === t && C(e, { result: o }).catch(() => {
      });
    }, 3500)
  );
}
window.danville17 = {
  open: P,
  ready: N,
  name: X,
  record: (e) => Y("record", e),
  recordNight: (e) => Y("night", e),
  lobby(e) {
    l("direct17") && (l("direct17").hidden = !e || !i);
  },
  town(e) {
    const o = document.createElement("button");
    return o.id = "direct17", o.className = "edge", o.hidden = !0, o.textContent = "Invite friends", o.onclick = () => P(), o.style.cssText = "width:100%;margin-top:7px;padding-block:6px", l("actions").after(o), g = e, l("social").onclick = () => P(), k(), {
      session: () => {
      },
      profile: X,
      accountId: () => i?.id,
      career: () => i?.career,
      setKnife: (t) => m("knife", { knife: t }),
      openChest: (t) => m("openChest", { index: t }),
      equip: (t) => m("equip", { badge: t })
    };
  },
  join(e, o, t) {
    try {
      if (new URLSearchParams(location.search).get("join") === "1" && sessionStorage.getItem("efd:join17") === "#room=" + e) {
        sessionStorage.removeItem("efd:join17"), N.then(() => o(e));
        return;
      }
    } catch {
    }
    t(e);
  }
};
if (h) {
  const e = document.createElement("button");
  e.id = "nightProfile", e.setAttribute("aria-label", "Friends and profile"), e.onclick = () => P(), l("mute").before(e), k();
}
const fe = h ? l("menu") : document.body;
new MutationObserver(() => {
  i && k();
}).observe(fe, { attributes: !0, attributeFilter: [h ? "hidden" : "data-view"] });
z && N.then(() => P());
