"use client";
import { useEffect, useState } from "react";

const SUPA = "https://cxmvtgjelcrocidlupmc.supabase.co";
const KEY = "sb_publishable_PA_X9j9McG6DsCL4Rr5Bqg_5jiPhGgr";
const headers = { apikey: KEY, "Content-Type": "application/json" };

export default function Home() {
  const [splash, setSplash] = useState(true);
  const [mode, setMode] = useState("welcome");
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [f, setF] = useState({ first: "", last: "", email: "", pass: "", pass2: "", code: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    setTimeout(() => setSplash(false), 2000);
    const saved = localStorage.getItem("nm_user");
    if (saved) { setUser(JSON.parse(saved)); if(!window.location.search.includes("boutique")){ window.location.href = "/dashboard.html"; } else { setMode("shop"); } }
    fetch(SUPA + "/rest/v1/products?select=*&status=eq.published", {
      headers: { apikey: KEY, Authorization: "Bearer " + KEY },
    }).then(r => r.json()).then(d => Array.isArray(d) && setProducts(d));
  }, []);

  async function call(path, body) {
    setLoading(true); setMsg("");
    const r = await fetch(SUPA + path, { method: "POST", headers, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({}));
    setLoading(false);
    if (!r.ok) throw new Error(d.msg || d.message || d.error_description || "Erreur, réessaie");
    return d;
  }

  async function signup() {
    if (f.pass !== f.pass2) return setMsg("Les mots de passe ne correspondent pas");
    if (f.pass.length < 6) return setMsg("Mot de passe : 6 caractères minimum");
    try {
      const d = await call("/auth/v1/signup", {
        email: f.email, password: f.pass,
        data: { first_name: f.first, last_name: f.last, full_name: f.first + " " + f.last },
      });
      if (d.access_token) return loginOk(d);
      setMsg("Compte créé. Entre le code reçu par email.");
      setMode("otp");
    } catch (e) { setMsg(e.message); }
  }

  async function verifyOtp() {
    try {
      const d = await call("/auth/v1/verify", { type: "signup", email: f.email, token: f.code });
      loginOk(d);
    } catch (e) { setMsg("Code incorrect ou expiré"); }
  }

  async function login() {
    try {
      const d = await call("/auth/v1/token?grant_type=password", { email: f.email, password: f.pass });
      loginOk(d);
    } catch (e) { setMsg("Email ou mot de passe incorrect"); }
  }

  function loginOk(d) {
    const u = d.user || { email: f.email };
    localStorage.setItem("nm_user", JSON.stringify(u));
    localStorage.setItem("nm_token", d.access_token || "");
    setUser(u); setMsg(""); Windows.location.href = "/dashboard.html";
  }

  async function forgot() {
    try {
      await call("/auth/v1/recover", { email: f.email });
      setMsg("Email de récupération envoyé. Vérifie ta boîte mail.");
    } catch (e) { setMsg(e.message); }
  }

  function logout() {
    localStorage.removeItem("nm_user");
    localStorage.removeItem("nm_token");
    setUser(null); setMode("welcome");
  }

  if (splash) return <main className="splash"><style>{css}</style><div className="logo">🛍️ NovaMarket</div></main>;

  const titles = { welcome: "Bienvenue sur NovaMarket", login: "Bon retour", signup: "Crée ton compte", otp: "Vérifie ton email", forgot: "Mot de passe oublié", shop: "Nos produits" };

  return (
    <main className="page"><style>{css}</style>
      <div className="waves">
        <div className="brand">🛍️ NovaMarket</div>
        <h1>{titles[mode]}</h1>
        <p>{user ? "Connecté : " + user.email : "Acheter et vendre partout dans le monde."}</p>
      </div>

      <div className="sheet">
        {msg && <p className="msg">{msg}</p>}

        {mode === "welcome" && <>
          <button className="btn" onClick={() => setMode("login")}>Se connecter</button>
          <button className="btn light" onClick={() => setMode("signup")}>Créer un compte</button>
          <p className="link" onClick={() => setMode("shop")}>Continuer sans compte →</p>
        </>}

        {mode === "signup" && <div className="form">
          <input placeholder="Prénom" value={f.first} onChange={set("first")} />
          <input placeholder="Nom" value={f.last} onChange={set("last")} />
          <input placeholder="Email" type="email" value={f.email} onChange={set("email")} />
          <input placeholder="Mot de passe" type="password" value={f.pass} onChange={set("pass")} />
          <input placeholder="Confirmer le mot de passe" type="password" value={f.pass2} onChange={set("pass2")} />
          <button className="btn" disabled={loading} onClick={signup}>{loading ? "Création..." : "Créer mon compte"}</button>
          <p className="link" onClick={() => setMode("login")}>Déjà un compte ? Se connecter</p>
        </div>}

        {mode === "otp" && <div className="form">
          <p>On a envoyé un code à <b>{f.email}</b></p>
          <input placeholder="Code à 6 chiffres" inputMode="numeric" value={f.code} onChange={set("code")} />
          <button className="btn" disabled={loading} onClick={verifyOtp}>{loading ? "Vérification..." : "Vérifier mon compte ✅"}</button>
        </div>}

        {mode === "login" && <div className="form">
          <input placeholder="Email" type="email" value={f.email} onChange={set("email")} />
          <input placeholder="Mot de passe" type="password" value={f.pass} onChange={set("pass")} />
          <button className="btn" disabled={loading} onClick={login}>{loading ? "Connexion..." : "Se connecter"}</button>
          <p className="link" onClick={() => setMode("forgot")}>Mot de passe oublié ?</p>
          <p className="link" onClick={() => setMode("signup")}>Nouveau ? Créer un compte</p>
        </div>}

        {mode === "forgot" && <div className="form">
          <input placeholder="Ton email" type="email" value={f.email} onChange={set("email")} />
          <button className="btn" disabled={loading} onClick={forgot}>{loading ? "Envoi..." : "Recevoir le lien"}</button>
          <p className="link" onClick={() => setMode("login")}>← Retour à la connexion</p>
        </div>}

        {mode === "shop" && <>
          <h2>Produits</h2>
          {products.length === 0 && <p>Aucun produit publié pour le moment.</p>}
          {products.map((p, i) => (
            <div key={p.id} className="card" style={{ animationDelay: `${i * 0.12}s` }}>
              <h3>{p.name}</h3><p>{p.description}</p>
              <b>{p.price_cents / 100} {p.currency}</b><p>Stock : {p.stock}</p>
            </div>
          ))}
          {user
            ? <button className="btn light" onClick={logout}>Se déconnecter</button>
            : <p className="link" onClick={() => setMode("welcome")}>← Retour</p>}
        </>}
      </div>
    </main>
  );
}

const css = `
*{box-sizing:border-box}body{margin:0;font-family:sans-serif}
@keyframes logoIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
@keyframes waveMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes slideUp{from{opacity:0;transform:translateY(50px)}to{opacity:1;transform:translateY(0)}}
.splash{height:100vh;background:linear-gradient(135deg,#2b3bff,#7b5cff);display:flex;align-items:center;justify-content:center}
.logo{color:#fff;font-size:38px;font-weight:bold;animation:logoIn 1s ease both}
.page{min-height:100vh;background:#fff}
.waves{color:#fff;padding:28px 22px 90px;background:linear-gradient(135deg,#0b0b5c,#2b3bff,#7b5cff,#ff7ad9,#6ee7ff);background-size:300% 300%;animation:waveMove 7s ease infinite;border-radius:0 0 45% 18%}
.brand{font-weight:bold}.waves h1{font-size:36px;margin:32px 0 8px}
.sheet{background:#fff;margin:-55px 16px 90px;padding:22px;border-radius:28px;box-shadow:0 15px 40px rgba(0,0,0,.15);animation:slideUp .7s ease both}
.btn{width:100%;padding:16px;border:0;border-radius:14px;background:#2b3bff;color:#fff;font-size:17px;margin:8px 0;cursor:pointer}
.btn:disabled{opacity:.6}.btn.light{background:#eef0ff;color:#2b3bff}
.card{border:1px solid #eee;border-radius:16px;padding:16px;margin:12px 0;animation:slideUp .7s ease both}
.form{animation:slideUp .5s ease both}
input{width:100%;padding:15px;margin:8px 0;border:0;border-bottom:2px solid #e5e7ff;font-size:16px;outline:none}
input:focus{border-color:#2b3bff}
.link{text-align:center;color:#2b3bff;cursor:pointer;margin:14px 0}
.msg{background:#eef0ff;color:#2b3bff;padding:12px;border-radius:12px;text-align:center}
`;
