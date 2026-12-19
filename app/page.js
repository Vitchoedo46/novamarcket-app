"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [splash, setSplash] = useState(true);
  const [mode, setMode] = useState("welcome");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setTimeout(() => setSplash(false), 2200);
    fetch("https://cxmvtgjelcrocidlupmc.supabase.co/rest/v1/products?select=*&status=eq.published", {
      headers: {
        apikey: "sb_publishable_PA_X9j9McG6DsCL4Rr5Bqg_5jiPhGgr",
        Authorization: "Bearer sb_publishable_PA_X9j9McG6DsCL4Rr5Bqg_5jiPhGgr",
      },
    }).then(r => r.json()).then(d => Array.isArray(d) && setProducts(d));
  }, []);

  if (splash) return (
    <main className="splash"><style>{css}</style>
      <div className="logo">🛍️ NovaMarket</div>
    </main>
  );

  return (
    <main className="page"><style>{css}</style>
      <div className="waves">
        <div className="brand">🛍️ NovaMarket</div>
        <h1>{mode === "signup" ? "Crée ton compte" : mode === "login" ? "Bon retour" : mode === "shop" ? "Nos produits" : "Bienvenue sur NovaMarket"}</h1>
        <p>Acheter et vendre partout dans le monde.</p>
      </div>

      <div className="sheet">
        {mode === "welcome" && <>
          <button className="btn" onClick={() => setMode("login")}>Se connecter</button>
          <button className="btn light" onClick={() => setMode("signup")}>Créer un compte</button>
          <p className="link" onClick={() => setMode("shop")}>Continuer sans compte →</p>
        </>}

        {mode === "shop" && <>
          <h2>Produits</h2>
          {products.map((p,i) => (
            <div key={p.id} className="card" style={{animationDelay:`${i*0.15}s`}}>
              <h3>{p.name}</h3><p>{p.description}</p>
              <b>{p.price_cents/100} {p.currency}</b><p>Stock : {p.stock}</p>
            </div>
          ))}
          <p className="link" onClick={() => setMode("welcome")}>← Retour</p>
        </>}

        {(mode === "login" || mode === "signup") && <div className="form">
          {mode === "signup" && <input placeholder="Nom complet" />}
          <input placeholder="Email" />
          <input type="password" placeholder="Mot de passe" />
          {mode === "signup" && <input type="password" placeholder="Confirmer le mot de passe" />}
          <button className="btn" onClick={() => setMode("shop")}>
            {mode === "signup" ? "Créer mon compte" : "Se connecter"}
          </button>
          <p className="link" onClick={() => setMode(mode === "signup" ? "login" : "signup")}>
            {mode === "signup" ? "Déjà un compte ? Se connecter" : "Nouveau ? Créer un compte"}
          </p>
          <p className="link" onClick={() => setMode("welcome")}>← Retour</p>
        </div>}
      </div>
    </main>
  );
}

const css = `
*{box-sizing:border-box} body{margin:0;font-family:sans-serif}
@keyframes logoIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
@keyframes waveMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes slideUp{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:translateY(0)}}
.splash{height:100vh;background:#2b3bff;display:flex;align-items:center;justify-content:center}
.logo{color:white;font-size:38px;font-weight:bold;animation:logoIn 1s ease both}
.page{min-height:100vh;background:white}
.waves{color:white;padding:28px 22px 90px;background:linear-gradient(135deg,#0b0b5c,#2b3bff,#7b5cff,#ff7ad9,#6ee7ff);background-size:300% 300%;animation:waveMove 7s ease infinite;border-radius:0 0 45% 18%}
.brand{font-weight:bold}.waves h1{font-size:38px;margin:35px 0 8px;color:white}
.sheet{background:white;margin:-55px 16px 20px;padding:22px;border-radius:28px;box-shadow:0 15px 40px rgba(0,0,0,.15);animation:slideUp .7s ease both}
.btn{width:100%;padding:16px;border:0;border-radius:14px;background:#2b3bff;color:white;font-size:17px;margin:8px 0;cursor:pointer}
.btn.light{background:#eef0ff;color:#2b3bff}
.card{border:1px solid #eee;border-radius:16px;padding:16px;margin:12px 0;animation:slideUp .7s ease both}
.form{animation:slideUp .5s ease both}
input{width:100%;padding:15px;margin:8px 0;border:0;border-bottom:1px solid #ddd;font-size:16px;outline:none}
.link{text-align:center;color:#2b3bff;cursor:pointer}
`;
