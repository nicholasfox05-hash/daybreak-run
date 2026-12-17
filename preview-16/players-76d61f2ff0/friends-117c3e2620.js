const ce = Object.freeze([1, 3, 5, 7]), q = (e) => Number.isInteger(e) && e >= 0 && !ce.includes(e), te = (e) => q(e) ? e : 0;
function de(e, o = !1) {
  let t = o ? 100 : 140, a = 1;
  const n = o ? 50 : 30, s = o ? 10 : 300;
  for (; e >= t && a < s; )
    e -= t, t = o ? t + n : Math.min(t + n, 1610), a++;
  const r = a === s;
  return { level: a, need: t, current: r ? t : e, max: r, percent: r ? 100 : Math.floor(100 * e / t) };
}
const pe = ":host{all:initial;--a: #ff915a;--b: #223343;--t: #abc0cf}*{box-sizing:border-box}dialog{color:#f6f9fb;background:radial-gradient(ellipse at 100% 0,#203440,transparent 60%),#0d1924;border:1px solid #38505f;border-radius:16px;width:min(512px,95vw);max-width:95vw;padding:clamp(15px,3.6vw,28px);max-height:92dvh;box-shadow:0 32px 110px #0009;font:500 15px/1.4 system-ui,sans-serif;color-scheme:dark;overscroll-behavior:contain;scrollbar-width:thin;-webkit-user-select:text;user-select:text}dialog::backdrop{background:#040910c9;-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}h1,h2,b,strong{font-weight:800;line-height:1.12}h1{margin:4px 0;font-size:clamp(23px,6vw,32px);letter-spacing:-.035em}h2{font-size:19px;margin:20px 0 0}p,.tip{color:#c8d7e1;font-size:14px;margin:16px 0}header,.row,article,section,nav,.account,.settings,.xp{display:flex;align-items:center;gap:9px}header,.xp,.account{justify-content:space-between}header{padding-bottom:14px;border-bottom:1px solid #ffffff1c}small{font-size:12px;color:var(--t);font-weight:600}header small{font-size:11px;color:var(--a);letter-spacing:.15em;font-weight:800}button,input,select{font:inherit;outline-offset:3px;color:inherit;background:var(--b);padding:10px 13px;border:1px solid transparent;border-radius:7px;min-width:0}button,summary{cursor:pointer;font-size:14px;font-weight:700;transition:background .15s}button{white-space:nowrap}button:hover,summary:hover{background:#365166}header button{font-size:25px;line-height:1;width:39px;padding:5px}button.yes{background:var(--a);color:#1d100a}button.yes:hover{background:#ffbb8b}input,select{background:#09131c;border-color:#425566;flex:1;font-size:15px}input::placeholder{color:#91a5b3}label{display:block;font-weight:600;font-size:14px;margin-bottom:7px}form+form,.account{border-top:1px solid #ffffff1e;margin-top:20px;padding-top:16px}form small{display:block;margin-top:7px}.account,.settings{flex-wrap:wrap}.settings{margin:16px 0;gap:8px 16px}.settings label{font-weight:500;cursor:pointer;color:#d6e0e8}input[type=checkbox]{margin-right:6px;accent-color:var(--a);vertical-align:middle}output{display:block;color:#ffd0ab;font-size:14px;min-height:20px;margin-top:10px}section{margin:14px 0 20px}img{border-radius:8px;object-fit:cover;object-position:center 24%;height:48px;width:48px;background:#243848}.person{display:grid;gap:2px;flex:1}.person span{font-size:12px;color:var(--t)}.person span.on{color:#7ff0c0}#myCode,code{font:700 16px monospace;letter-spacing:.06em}code{overflow-wrap:anywhere;display:block;padding:16px;background:#09131c;border-radius:8px;margin-bottom:20px;color:#ffe2cd}nav{gap:0;border-bottom:1px solid #ffffff22}nav button{flex:1;background:none;border-radius:0;color:var(--t);border-bottom:2px solid transparent}nav button.active{border-color:var(--a);color:var(--a)}.list{margin-top:14px}article{padding:10px 0;border-bottom:1px solid #ffffff16;flex-wrap:wrap}article img{width:40px;height:40px}article button,section button{font-size:13px;padding:9px 11px}summary{list-style:none;padding:8px;border-radius:5px}details[open]{flex-basis:100%;display:flex;justify-content:end}.empty{color:var(--t);margin:20px 0 0;padding:14px;border:1px dashed #ffffff26;border-radius:8px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:18px 0}.stats>div{background:#243643a1;border-radius:8px;padding:11px;display:grid;gap:5px}strong{font-size:22px;color:#fff}.stats span{font-size:13px;font-weight:700}.xp{font-size:13px;color:#d9e9f3}progress{width:100%;accent-color:var(--a);margin:6px 0 14px;height:10px}.google:not(:empty){margin:10px 0 16px}.account .google,.account p{margin:0}@media(max-width:460px){section{flex-wrap:wrap}section img{display:none}article button,section button{padding:8px;font-size:12px}article img{width:30px;height:34px}#myCode{font-size:14px}.stats>div{padding:7px}input,select,button{padding:9px 7px;font-size:13px}.stats span,.stats small{font-size:11px}.row{gap:5px}}#alert17{position:fixed;top:clamp(60px,10vh,100px);right:3vw;max-width:90vw;z-index:60;box-shadow:0 8px 28px #0005;background:#132431;color:#fff;border:1px solid #ff915a;border-left:4px solid #ff915a;font:600 14px/1.5 system-ui;padding:12px 16px}#alert17:hover{background:#264255}@media(max-width:440px){section{gap:5px}section button{padding:7px 5px;font-size:11px}}a{font-size:12px;color:var(--t);text-underline-offset:3px}a:hover{color:#fff}.google iframe{color-scheme:light}.google:not(:empty){width:max-content;max-width:100%;margin-inline:auto}", G = "https://danville-people-17.nicholasfox05.workers.dev", F = "efd:session:17", fe = [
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
], V = [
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
], U = { seek: "Sears & Seek", gun: "Gun Game", royale: "Battle Royale" }, l = (e) => document.getElementById(e), p = !!l("menu") && !!l("party"), B = document.createElement("div");
B.id = "people17";
document.body.append(B);
const J = B.attachShadow({ mode: "open" });
J.innerHTML = "<style>" + pe + '</style><dialog aria-labelledby="heading"><header><div><small>ESCAPE FROM DANVILLE</small><h1 id="heading">Players</h1></div><button type="button" aria-label="Close" data-act="close">×</button></header><main></main><output role="status"></output><a href="/privacy/" target="_blank" rel="noopener">Privacy policy</a></dialog>';
const E = document.createElement("button");
E.id = "alert17";
E.hidden = !0;
E.onclick = () => z();
J.append(E);
const u = (e) => J.querySelector(e), c = u("dialog"), I = u("main"), $ = u("output");
let i, m, P = "", N, g, w = "friends", b = !1, W = 0, d = "", X = "", j = new URLSearchParams(location.search).get("friend")?.toUpperCase();
/^[A-F0-9]{10}$/.test(j) || (j = "");
try {
  d = localStorage.getItem(F) || "";
} catch {
}
let Y;
const f = (e) => {
  clearTimeout(Y), $.textContent = e, e && (Y = setTimeout(() => $.textContent = "", 6500));
}, Q = () => i?.name, v = (e, o, t = "", a = "") => '<button type="button" data-act="' + e + '" data-id="' + t + '" class="' + a + '">' + o + "</button>", oe = (e) => '<img alt="" src="./' + (V[te(e)] || V[0]) + '-small.webp">', ne = (e, o, t = "", a = 12) => '<input autocomplete="off" name="' + e + '" aria-label="' + o + '" placeholder="' + o + '" required maxlength="' + a + '" value="' + t + '">', ie = (e = "") => ne("handle", "Player name", e), S = () => i?.contacts || [], k = (e) => e.room && e.expires > Date.now(), T = () => {
  if (p) {
    const n = l("party").dataset.invite;
    return n ? "seek:" + n : "";
  }
  const e = m?.getRoom()?.code;
  if (!e) return "";
  const o = m.url(e), t = new URL(o), a = t.searchParams.get("town") || "local";
  return [t.searchParams.get("mode") === "gun" ? "gun" : "royale", a, e].join(":");
}, ue = async (e) => {
  if (!k(e)) {
    f("That invite expired. Ask for another.");
    return;
  }
  const [o, t, a] = e.room.split(":"), n = new URL(o === "seek" ? "/seek/" : "/", location.origin);
  o !== "seek" && (n.searchParams.set("mode", o), t !== "local" && n.searchParams.set("town", t), n.searchParams.set("server", "hosted")), n.hash = "room=" + (a || t), n.searchParams.set("join", "1");
  try {
    sessionStorage.setItem("efd:join17", n.hash);
  } catch {
  }
  y("dismiss", { other: e.id }).catch(() => {
  }), location.assign(n.href);
};
function O(e) {
  d = e || "";
  try {
    e ? localStorage.setItem(F, e) : localStorage.removeItem(F);
  } catch {
    f("This browser cannot keep you signed in.");
  }
}
function C() {
  p && window.dispatchEvent(new Event("seek-social"));
  const e = S().filter((r) => k(r) || r.kind === "incoming"), o = e.length, t = u("#alert17"), a = p ? !l("menu").hidden : document.body.dataset.view === "lobby";
  if (o && a && !c.open && !l("party")?.open && (!l("overlay") || l("overlay").hidden)) {
    const r = e.find(k) || e[0];
    t.textContent = k(r) ? r.name + " invited you to " + U[r.room.split(":")[0]] + "   ›" : r.name + " sent you a friend request   ›", t.hidden = !1;
  } else t.hidden = !0;
  const n = i ? i.name : "Profile & friends", s = l(p ? "nightProfile" : "social");
  if (s)
    if (s.hidden = !1, s.title = n + " · Friends" + (o ? " (" + o + " new)" : ""), p) {
      s.textContent = (i ? n + " · Friends" : n) + (o ? "  • " + o : "");
      const r = l("invite17");
      r && ((r.querySelector("span") || r).textContent = o ? "Friends (" + o + ")" : i ? "Invite friends" : "Sign in");
    } else
      l("socialName").textContent = i ? n : "Friends", l("friendCount").hidden = !o, l("friendCount").textContent = o || "";
}
async function y(e, o = {}, t = !1) {
  const a = d, n = ++W, r = await (await fetch(G + "/profile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ op: e, session: a, ...o }),
    signal: AbortSignal.timeout(1e4),
    keepalive: e === "record" || e === "night" || e === "logout" || e === "dismiss"
  })).json();
  if (!(a !== d || t && W !== n)) {
    if (r.error)
      throw r.error === "Sign in again." && (O(""), i = null, g = "", C(), m?.onProfile(), c.open && L()), Error(r.error);
    if (e === "logout")
      O(""), i = null, g = "", window.google?.accounts?.id.disableAutoSelect();
    else {
      const x = !i, A = x || JSON.stringify(i.career) !== JSON.stringify(r.career) || i.name !== r.name || i.hero !== r.hero;
      if (r.session && O(r.session), r.recovery && (g = r.recovery), delete r.recovery, delete r.session, i = r, A && !m?.getRoom() && m?.canPlay() && (x || e === "save") && m.choose(te(i.hero)), t && !A)
        return C(), R(), !0;
    }
    return C(), m?.onProfile(), R(), !0;
  }
}
function K(e) {
  f(
    e.name === "TypeError" || e.name === "TimeoutError" ? "Can’t reach profiles. Please retry." : e.message
  );
}
async function h(e, o = {}, t = "") {
  if (b) return !1;
  b = !0, f(""), c.setAttribute("aria-busy", "true");
  try {
    return await y(e, o) ? (e === "google" && (w = j ? "friends" : "profile"), e === "add" && (j = ""), c.open && L(), f(t), !0) : !1;
  } catch (a) {
    return K(a), !1;
  } finally {
    b = !1, c.removeAttribute("aria-busy");
  }
}
async function D() {
  if (!(!P || i?.linked || !u(".google"))) {
    N || (N = new Promise((e, o) => {
      const t = document.createElement("script");
      t.src = "https://accounts.google.com/gsi/client", t.onload = e, t.onerror = o, document.head.append(t);
    }));
    try {
      if (await N, !u(".google")) return;
      const e = [...crypto.getRandomValues(new Uint8Array(24))].map((t) => t.toString(16).padStart(2, "0")).join(""), o = d;
      window.google.accounts.id.initialize({
        client_id: P,
        nonce: e,
        auto_select: !1,
        callback: ({ credential: t }) => {
          d === o && c.open && h(
            "google",
            { credential: t, nonce: e },
            o ? "Google account connected." : "Signed in. Choose your player name."
          );
        }
      }), window.google.accounts.id.renderButton(u(".google"), {
        theme: "outline",
        size: "large",
        shape: "rectangular",
        width: 245,
        text: i ? "continue_with" : "signin_with"
      });
    } catch {
      f("Google couldn’t load. You can use a private key.");
    }
  }
}
const re = () => i?.linked ? "<p>Google account connected</p>" : '<div class="google"></div>';
function ge() {
  const e = i.career, o = de(e.xp), t = (n) => [n?.friends, n?.bots].reduce((s, r) => [s[0] + (r?.matches || 0), s[1] + (r?.wins || 0)], [0, 0]), a = (n, [s, r], x = "wins") => "<div><strong>" + r + " <small>" + x + "</small></strong><span>" + n + "</span><small>" + s + " played</small></div>";
  return '<div class="stats">' + a("Sears & Seek", [e.night?.matches || 0, e.night?.wins || 0], "escapes") + a("Battle Royale", t(e.royale)) + a("Gun Game", t(e.modes)) + '</div><div class="xp"><b>Level ' + o.level + "</b><span>" + e.xp.toLocaleString() + ' XP total</span></div><progress value="' + o.percent + '" max="100"></progress><form data-op="save"><label>Player name and favorite runner</label><div class="row">' + ie(i.name) + '<select aria-label="Favorite runner" name="hero">' + (q(i.hero) ? "" : '<option value="keep" selected>Keep saved favorite (paused)</option>') + fe.map((n, s) => q(s) ? '<option value="' + s + '" ' + (i.hero === s ? "selected" : "") + ">" + n + "</option>" : "").join("") + '</select></div><div class="settings"><label><input type="checkbox" name="visible" ' + (i.visible ? "checked" : "") + '> Show online status</label><label><input type="checkbox" name="invites" ' + (i.invites ? "checked" : "") + '> Allow friend invites</label></div><button class="yes">Save changes</button></form><div class="account">' + (P && !i.linked ? "<p>Connect Google to sign in to this profile.</p>" : "") + re() + v("logout", "Sign out") + "</div>";
}
function me() {
  const e = T();
  return '<div class="tip">' + (e ? "Invite friends to your " + U[e.split(":")[0]] + " room. Invites last two minutes." : p && l("party").open ? "Choose Create room, then Invite friends." : v("room", p ? "With friends" : "Create a room") + "  to invite friends.") + '</div><form class="row" data-op="add">' + ne("other", "Enter friend code", j, 12) + '<button class="yes">Add friend</button></form><div class="list"></div>';
}
function R(e = !1) {
  const o = u(".list");
  if (!o || !i || !c.open) return;
  const t = JSON.stringify([T(), S().map((n) => [n, k(n)])]);
  if (X === t && !e) return;
  X = t;
  const a = (n) => k(n) ? 0 : n.kind === "incoming" ? 1 : n.kind === "friend" ? n.online ? 2 : 3 : n.kind === "sent" ? 4 : 5;
  o.innerHTML = [...S()].sort((n, s) => a(n) - a(s) || n.name.localeCompare(s.name)).map((n) => {
    const s = (ae, se, le = "") => v(ae, se, n.id, le), r = n.kind === "friend", x = k(n), A = x ? U[n.room.split(":")[0]] + " invite" : r ? n.online ? "Online" : "Offline" : { incoming: "Friend request", sent: "Request sent", block: "Blocked" }[n.kind];
    let _ = x ? s("join", "Join now", "yes") + s("dismiss", "Dismiss") : n.kind === "incoming" ? s("accept", "Accept", "yes") + s("remove", "Decline") : n.kind === "sent" ? s("remove", "Cancel") : n.kind === "block" ? s("unblock", "Unblock") : T() ? s("invite", "Invite", "yes") : "";
    return (r || n.kind === "incoming") && (_ += '<details><summary aria-label="Manage ' + n.name + '">•••</summary><div>' + (r ? s("remove", "Remove") : "") + s("block", "Block") + "</div></details>"), "<article>" + oe(n.hero) + '<div class="person"><b>' + n.name + '</b><span class="' + (n.online ? "on" : "") + '">' + A + "</span></div>" + _ + "</article>";
  }).join("") || '<p class="empty">Copy your code above and send it to a friend. Accept their request here to play together.</p>';
}
function L() {
  if (f(""), u("h1").textContent = i ? i.name : "Profile & friends", g) {
    I.innerHTML = "<h2>Save your private sign-in key</h2><p>Use this key to sign in on another device. Anyone with it can open your profile. This is the only time it’s shown.</p><code>" + g + '</code><div class="row">' + v("key", "Copy private key") + v("saved", "I saved it", "", "yes") + "</div>";
    return;
  }
  if (!i) {
    I.innerHTML = "<p>Keep your level, unlocks and friends across all three games. Guest progress stays on this device.</p>" + re() + '<form data-op="create"><label>Create a profile with a private key</label><div class="row">' + ie() + '<button class="yes">Create profile</button></div><small>2–12 letters, numbers, underscores or dashes</small></form><form data-op="login"><label>Already have a key?</label><div class="row"><input name="recovery" type="password" placeholder="Private sign-in key" aria-label="Private sign-in key" required autocomplete="off" maxlength="64"><button>Sign in</button></div></form>', D();
    return;
  }
  I.innerHTML = "<section>" + oe(i.hero) + '<div class="person"><small>Friend code</small><b id="myCode">' + i.id + "</b></div>" + v("copy", "Copy code") + v("link", "Copy link") + "</section><nav>" + v("friends", "Friends", "", w === "friends" ? "active" : "") + v("profile", "My profile", "", w === "profile" ? "active" : "") + "</nav>" + (w === "profile" ? ge() : me()), D(), R(!0);
}
function z(e = "friends") {
  w = e, E.hidden = !0, L(), c.open || c.showModal(), R(!0), d && !b && y("get", {}, !0).then(() => {
    !u("#myCode") && i && !g && L();
  }).catch(K), P || fetch(G + "/config").then((o) => o.json()).then((o) => {
    P = o.clientId, P && c.open && (i && w === "profile" && !i.linked && u(".google") && u(".google").setAttribute("aria-label", "Connect your Google account"), D());
  }).catch(() => {
  });
}
c.addEventListener("cancel", (e) => {
  (g || b) && e.preventDefault();
});
c.addEventListener("close", () => {
  I.replaceChildren(), f("");
});
for (const e of ["keydown", "keyup", "keypress", "mousedown", "pointerdown", "wheel"])
  c.addEventListener(e, (o) => o.stopPropagation());
c.addEventListener("submit", (e) => {
  e.preventDefault();
  const o = new FormData(e.target), t = e.target.dataset.op;
  t === "login" && h(t, { recovery: o.get("recovery").trim().toLowerCase() }), t === "create" && h(t, { name: o.get("handle").trim(), hero: m?.runner() ?? 0 }), t === "add" && h(t, { other: o.get("other").toUpperCase().replace(/[\s-]/g, "") }, "Request sent."), t === "save" && h(
    t,
    {
      name: o.get("handle").trim(),
      hero: o.get("hero") === "keep" ? i.hero : Number(o.get("hero")),
      visible: o.has("visible"),
      invites: o.has("invites")
    },
    "Changes saved."
  );
});
c.addEventListener("click", async (e) => {
  e.stopPropagation();
  const o = e.target.closest("button[data-act]");
  if (!o || b) return;
  const { act: t, id: a } = o.dataset;
  if (t === "close") {
    g ? f("Save your sign-in key before closing.") : c.close();
    return;
  }
  if (t === "saved") {
    g = "", L();
    return;
  }
  if (t === "profile" || t === "friends") {
    w = t, L();
    return;
  }
  if (["copy", "key", "link"].includes(t)) {
    try {
      await navigator.clipboard.writeText(
        t === "key" ? g : t === "link" ? location.origin + "/?friend=" + i.id : i.id
      ), f(
        t === "key" ? "Private key copied. Store it somewhere safe." : t === "link" ? "Friend link copied." : "Friend code copied."
      );
    } catch {
      f("Select the code and copy it manually.");
    }
    return;
  }
  if (t === "room") {
    c.close(), p ? l("friends").click() : l("invite").click();
    return;
  }
  if (t === "join") {
    const n = S().find((s) => s.id === a);
    if (T() && o.textContent !== "Leave & join") {
      o.textContent = "Leave & join", f("This will leave your current room. Click again to switch.");
      return;
    }
    n && await ue(n);
    return;
  }
  if (["remove", "block"].includes(t) && S().find((n) => n.id === a)?.kind === "friend" && !o.dataset.confirm) {
    o.dataset.confirm = "1", o.textContent = "Confirm";
    return;
  }
  if (t === "invite") {
    await h(t, { other: a, room: T() }, "Invite sent. They have two minutes to join.");
    return;
  }
  await h(t, { other: a }, t === "accept" ? "Friend added." : "");
});
const H = () => {
  d && !b && !document.hidden && y("get", {}, !0).catch((e) => {
    c.open && K(e);
  });
}, M = d ? y("get", {}, !0).catch(() => {
}) : Promise.resolve();
let Z = 0;
setInterval(() => {
  const e = p && l("party")?.dataset.invite;
  Date.now() - Z >= (e ? 2300 : 9700) && (Z = Date.now(), H());
}, 1250);
document.addEventListener("visibilitychange", H);
window.addEventListener("storage", (e) => {
  (e.key === F || e.key === null) && (i = null, g = "", d = e.newValue || "", C(), m?.onProfile(), c.open && c.close(), H());
});
function ee(e, o) {
  if (!d || !o.id) return;
  const t = d;
  y(e, { result: o }).catch(
    () => setTimeout(() => {
      d === t && y(e, { result: o }).catch(() => {
      });
    }, 3500)
  );
}
window.danville17 = {
  open: z,
  ready: M,
  name: Q,
  hasSession: () => !!d,
  roomUser: () => i?.id,
  relation: (e) => e === i?.id ? "self" : S().find((o) => o.id === e)?.kind,
  async roomFriend(e) {
    const o = S().find((t) => t.id === e)?.kind;
    if (!(o && o !== "incoming")) {
      if (b) throw Error("Please finish your profile change first.");
      b = !0;
      try {
        await y(o === "incoming" ? "accept" : "add", { other: e });
      } catch (t) {
        throw await y("get", {}, !0).catch(() => {
        }), t;
      } finally {
        b = !1;
      }
    }
  },
  async roomTicket() {
    const e = d;
    if (!e || !i) return;
    const t = await (await fetch(G + "/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ op: "roomTicket", session: e }),
      signal: AbortSignal.timeout(4500)
    })).json();
    return e === d ? t.ticket : void 0;
  },
  startNight() {
    c.open && !g && c.close();
  },
  record: (e) => ee("record", e),
  recordNight: (e) => ee("night", e),
  lobby(e) {
    l("direct17") && (l("direct17").hidden = !e || !i);
  },
  town(e) {
    const o = document.createElement("button");
    return o.id = "direct17", o.className = "edge", o.hidden = !0, o.textContent = "Invite friends", o.onclick = () => z(), o.style.cssText = "width:100%;margin-top:7px;padding-block:6px", l("actions").after(o), m = e, l("social").onclick = () => z(), C(), {
      session: () => {
      },
      profile: Q,
      accountId: () => i?.id,
      career: () => i?.career,
      setKnife: (t) => h("knife", { knife: t }),
      openChest: (t) => h("openChest", { index: t }),
      equip: (t) => h("equip", { badge: t })
    };
  },
  join(e, o, t) {
    try {
      if (new URLSearchParams(location.search).get("join") === "1" && sessionStorage.getItem("efd:join17") === "#room=" + e) {
        sessionStorage.removeItem("efd:join17"), M.then(() => o(e));
        return;
      }
    } catch {
    }
    t(e);
  }
};
if (p) {
  const e = document.createElement("button");
  e.id = "nightProfile", e.setAttribute("aria-label", "Friends and profile"), e.onclick = () => z(), l("mute").before(e), C();
}
const he = p ? l("menu") : document.body;
new MutationObserver(() => {
  i && C();
}).observe(he, { attributes: !0, attributeFilter: [p ? "hidden" : "data-view"] });
j && M.then(() => z());
