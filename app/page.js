"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const SUPA = "https://cxmvtgjelcrocidlupmc.supabase.co";
const KEY = "sb_publishable_PA_X9j9McG6DsCL4Rr5Bqg_5jiPhGgr";
const headers = { apikey: KEY, "Content-Type": "application/json" };
const EASE = [0.22, 1, 0.36, 1];

export default function Home() {
  const [splash, setSplash] = useState(true);
  const [mode, setMode] = useState("welcome");
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [f, setF] = useState({ first: "", last: "", email: "", pass: "", pass2: "", code: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const reduce = useReducedMotion();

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
    setUser(u); setMsg(""); window.location.href = "/dashboard.html";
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

  if (splash) return (
    <main className="splash"><style>{css}</style>
      <motion.div className="logo"
        initial={reduce ? {opacity:0} : {opacity:0, scale:.6, filter:"blur(12px)"}}
        animate={{opacity:1, scale:1, filter:"blur(0px)"}}
        transition={{duration:1, ease:EASE}}>
        🛍️ NovaMarket
      </motion.div>
    </main>
  );

  const titles = { welcome: "Bienvenue sur NovaMarket", login: "Bon retour", signup: "Crée ton compte", otp: "Vérifie ton email", forgot: "Mot de passe oublié", shop: "Nos produits" };

  const screen = {
    initial: reduce ? {opacity:0} : {opacity:0, y:40, filter:"blur(10px)"},
    animate: {opacity:1, y:0, filter:"blur(0px)"},
    exit: reduce ? {opacity:0} : {opacity:0, y:-25, filter:"blur(8px)"},
    transition: {duration:.55, ease:EASE},
  };

  return (
    <main className="page"><style>{css}</style>
      <div className="waves">
        <div className="orb orb1" /><div className="orb orb2" />
        <div className="brand">🛍️ NovaMarket</div>
        <AnimatePresence mode="wait">
          <motion.h1 key={mode}
            initial={reduce ? {opacity:0} : {opacity:0, y:35, filter:"blur(12px)"}}
            animate={{opacity:1, y:0, filter:"blur(0px)"}}
            exit={{opacity:0, y:-20, filter:"blur(8px)"}}
            transition={{duration:.6, ease:EASE}}>
            {titles[mode]}
          </motion.h1>
        </AnimatePresence>
        <p>{user ? "Connecté : " + user.email : "Acheter et vendre partout dans le monde."}</p>
      </div>

      <motion.div className="sheet"
        initial={reduce ? {opacity:0} : {opacity:0, y:70}}
        animate={{opacity:1, y:0}}
        transition={{duration:.9, ease:EASE}}>
        {msg && <p className="msg">{msg}</p>}

        <AnimatePresence mode="wait">
        <motion.div key={mode} {...screen}>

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
            <motion.div key={p.id} className="card"
              initial={reduce ? {opacity:0} : {opacity:0, y:60, scale:.94}}
              whileInView={{opacity:1, y:0, scale:1}}
              viewport={{once:true, amount:.1}}
              whileHover={{y:-8, scale:1.02}}
              transition={{duration:.8, delay:Math.min(i*.1,.5), ease:EASE}}>
              <h3>{p.name}</h3><p>{p.description}</p>
              <b>{p.price_cents / 100} {p.currency}</b><p>Stock : {p.stock}</p>
            </motion.div>
          ))}
          {user
            ? <button className="btn light" onClick={logout}>Se déconnecter</button>
            : <p className="link" onClick={() => setMode("welcome")}>← Retour</p>}
        </>}

        </motion.div>
        </AnimatePresence>
      </motion.div>
    </main>
  );
}

const css = `
*{box-sizing:border-box}body{margin:0;font-family:sans-serif;overflow-x:hidden}
@keyframes waveMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes orbMove1{0%,100%{transform:translate(0,0)}33%{transform:translate(-35px,25px)}66%{transform:translate(20px,-15px)}}
@keyframes orbMove2{0%,100%{transform:translate(0,0)}33%{transform:translate(30px,-20px)}66%{transform:translate(-15px,20px)}}
.splash{height:100vh;background:linear-gradient(135deg,#2b3bff,#7b5cff);display:flex;align-items:center;justify-content:center}
.logo{color:#fff;font-size:38px;font-weight:bold}
.page{min-height:100vh;background:#fff}
.waves{position:relative;overflow:hidden;color:#fff;padding:28px 22px 90px;background:linear-gradient(135deg,#0b0b5c,#2b3bff,#7b5cff,#ff7ad9,#6ee7ff);background-size:300% 300%;animation:waveMove 7s ease infinite;border-radius:0 0 45% 18%}
.orb{position:absolute;border-radius:50%;filter:blur(60px);opacity:.35;pointer-events:none}
.orb1{width:190px;height:190px;background:#ff7ad9;top:-60px;right:-30px;animation:orbMove1 12s ease-in-out infinite}
.orb2{width:170px;height:170px;background:#6ee7ff;bottom:-40px;left:-40px;animation:orbMove2 15s ease-in-out infinite}
.brand,.waves h1,.waves p{position:relative;z-index:2}
.brand{font-weight:bold}.waves h1{font-size:36px;margin:32px 0 8px}
.sheet{background:#fff;margin:-55px 16px 90px;padding:22px;border-radius:28px;box-shadow:0 15px 40px rgba(0,0,0,.15);position:relative;z-index:3}
.btn{width:100%;padding:16px;border:0;border-radius:14px;background:#2b3bff;color:#fff;font-size:17px;margin:8px 0;cursor:pointer;transition:transform .3s,box-shadow .3s,filter .3s}
.btn:hover{transform:translateY(-3px);box-shadow:0 12px 30px rgba(43,59,255,.35);filter:brightness(1.06)}
.btn:active{transform:scale(.97)}
.btn:disabled{opacity:.6}.btn.light{background:#eef0ff;color:#2b3bff}
.card{border:1px solid #eee;border-radius:16px;padding:16px;margin:12px 0;box-shadow:0 4px 18px rgba(0,0,0,.04)}
.form input{width:100%}
input{width:100%;padding:15px;margin:8px 0;border:0;border-bottom:2px solid #e5e7ff;font-size:16px;outline:none;transition:border-color .3s}
input:focus{border-color:#2b3bff}
.link{text-align:center;color:#2b3bff;cursor:pointer;margin:14px 0}
.msg{background:#eef0ff;color:#2b3bff;padding:12px;border-radius:12px;text-align:center}
@media (prefers-reduced-motion: reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;
