export default async function Home() {
  const res = await fetch(
    "https://cxmvtgjelcrocidlupmc.supabase.co/rest/v1/products?select=*&status=eq.published",
    {
      headers: {
        apikey: "sb_publishable_PA_X9j9McG6DsCL4Rr5Bqg_5jiPhGgr",
        Authorization: "Bearer sb_publishable_PA_X9j9McG6DsCL4Rr5Bqg_5jiPhGgr",
      },
      cache: "no-store",
    }
  );
  const products = await res.json();

  return (
    <main style={{ padding: 20, fontFamily: "sans-serif" }}>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes gradient { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .title { font-size: 42px; background: linear-gradient(90deg,#ff6a00,#ee0979,#6a11cb,#2575fc); background-size: 300% 300%; -webkit-background-clip: text; color: transparent; animation: gradient 5s ease infinite, float 3s ease-in-out infinite; }
        .card { border: 1px solid #ddd; border-radius: 16px; padding: 16px; margin-bottom: 12px; animation: fadeUp .7s ease both; transition: transform .3s, box-shadow .3s; }
        .card:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 12px 30px rgba(0,0,0,.18); }
      `}</style>
      <h1 className="title">Bienvenue sur NovaMarket</h1>
      <p>La marketplace pour acheter et vendre partout dans le monde.</p>
      <h2>Produits</h2>
      {Array.isArray(products) && products.length > 0 ? (
        products.map((p, i) => (
          <div key={p.id} className="card" style={{ animationDelay: `${i * 0.15}s` }}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p><b>{p.price_cents / 100} {p.currency}</b></p>
            <p>Stock : {p.stock}</p>
          </div>
        ))
      ) : (
        <p>Aucun produit pour le moment.</p>
      )}
    </main>
  );
}
