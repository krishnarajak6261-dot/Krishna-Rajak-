 "use client";

import { useMemo, useState } from "react";
import { products, Product } from "@/lib/products";

const categories = [
  ["🎓","Study"],["💻","Tech"],["🏠","Home"],["🏋️","Fitness"],["🎁","Gifts"]
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [need, setNeed] = useState("study");
  const [budget, setBudget] = useState(2000);
  const [recs, setRecs] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [message, setMessage] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return products.filter(p =>
      (!category || p.category === category) &&
      (!q || `${p.name} ${p.category} ${p.tags.join(" ")}`.toLowerCase().includes(q))
    );
  }, [search, category]);

  async function getRecommendations() {
    const res = await fetch("/api/recommend", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({need,budget,category})
    });
    const data = await res.json();
    setRecs(data.recommendations || []);
    setMessage(data.recommendations?.length ? "We found products that fit your need and budget." : "Try increasing your budget or changing the category.");
  }

  function addToCart(p: Product) {
    setCart(c => [...c, p]);
    setMessage(`${p.name} added to your cart.`);
  }

  return (
    <>
      <header className="header">
        <nav className="nav">
          <div className="logo">Shop<span>pme</span></div>
          <div className="search">
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products, needs or categories..." />
            <button className="btn primary">Search</button>
          </div>
          <button className="btn light cart">🛒 {cart.length ? <span className="badge">{cart.length}</span> : null}</button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div>
            <h1>Shop smarter.<br/>Buy what you actually need.</h1>
            <p>Tell Shoppme what you need, your budget and your preference. We will help you discover useful products instead of making you scroll endlessly.</p>
            <div className="heroActions">
              <a className="btn primary" href="#assistant">Find my best product</a>
              <a className="btn" href="#products">Browse products</a>
            </div>
          </div>
        </section>

        <div className="container">
          <section id="assistant" className="assistant">
            <div className="sectionTitle">
              <div>
                <h2>🧠 Shoppme Shopping Assistant</h2>
                <div className="muted">Personalized suggestions based on your need + budget.</div>
              </div>
            </div>

            <p><b>What are you shopping for?</b></p>
            <div className="chips">
              {["study","tech","home","fitness","gift"].map(x =>
                <button key={x} className={`chip ${need===x ? "active":""}`} onClick={()=>setNeed(x)}>{x}</button>
              )}
            </div>

            <p><b>Budget: ₹{budget.toLocaleString("en-IN")}</b></p>
            <input style={{width:"100%"}} type="range" min="300" max="10000" step="100" value={budget} onChange={e=>setBudget(Number(e.target.value))}/>
            <div className="heroActions">
              <button className="btn primary" onClick={getRecommendations}>✨ Recommend for me</button>
            </div>
            {message && <div className="notice">{message}</div>}
          </section>

          {recs.length > 0 && (
            <section>
              <div className="sectionTitle"><div><h2>Best matches for you</h2><div className="muted">Why these products fit your request.</div></div></div>
              <div className="grid">{recs.map(p=><ProductCard key={p.id} p={p} onAdd={addToCart}/>)}</div>
            </section>
          )}

          <section>
            <div className="sectionTitle">
              <div><h2>Shop by category</h2><div className="muted">Find useful products quickly.</div></div>
            </div>
            <div className="chips">
              <button className={`chip ${!category ? "active":""}`} onClick={()=>setCategory("")}>All</button>
              {categories.map(([icon,name])=>
                <button key={name} className={`chip ${category===name ? "active":""}`} onClick={()=>setCategory(name)}>{icon} {name}</button>
              )}
            </div>
          </section>

          <section id="products">
            <div className="sectionTitle">
              <div><h2>Popular products</h2><div className="muted">{filtered.length} products available</div></div>
            </div>
            <div className="toolbar">
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Filter products..." />
              <select value={category} onChange={e=>setCategory(e.target.value)}>
                <option value="">All categories</option>
                {categories.map(([_,name])=><option key={name}>{name}</option>)}
              </select>
            </div>
            <div className="grid">{filtered.map(p=><ProductCard key={p.id} p={p} onAdd={addToCart}/>)}</div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="footerInner">
          <div><div className="logo">Shop<span>pme</span></div><p>Useful shopping. Better decisions.</p></div>
          <div><b>Customer promise</b><p>Clear recommendations • Useful products • Easy shopping</p></div>
        </div>
      </footer>
    </>
  );
}

function ProductCard({p,onAdd}:{p:Product,onAdd:(p:Product)=>void}) {
  return (
    <article className="card">
      <div className="productImg">{p.emoji}</div>
      <div className="productName">{p.name}</div>
      <div className="muted">⭐ {p.rating} · {p.category}</div>
      <p className="why">{p.description}</p>
      <div className="price">₹{p.price.toLocaleString("en-IN")} {p.oldPrice && <span className="old">₹{p.oldPrice.toLocaleString("en-IN")}</span>}</div>
      <div className="heroActions">
        <button className="btn primary" onClick={()=>onAdd(p)}>Add to cart</button>
      </div>
    </article>
  );
}
