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
      <h1>Bienvenue sur NovaMarket</h1>
      <p>La marketplace pour acheter et vendre partout dans le monde.</p>
      <h2>Produits</h2>
      {Array.isArray(products) && products.length > 0 ? (
        products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 10 }}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p>{p.price_cents / 100} {p.currency}</p>
            <p>Stock : {p.stock}</p>
          </div>
        ))
      ) : (
        <p>Aucun produit pour le moment.</p>
      )}
    </main>
  );
}
