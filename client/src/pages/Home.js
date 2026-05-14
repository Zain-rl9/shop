import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ProductsAPI } from "../api";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ProductsAPI.list().then(setProducts).finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <h1>Syeda Asra</h1>
        <p>USN:4BD23IS166</p>
        <p>Department:Information Science and Engineering</p>
        <Link to="/products" className="btn-primary">View Products</Link>
      </section>

      <section className="catalog">
        <h2>Latest Products</h2>
        {loading ? (
          <p>Loading...</p>
        ) : products.length === 0 ? (
          <p className="muted">No products yet. <Link to="/products/new">Add one</Link>.</p>
        ) : (
          <div className="catalog-list">
            {products.map((p) => (
              <article key={p.id} className="catalog-row">
                <div className="catalog-text">
                  <h3>{p.product_name}</h3>
                  <p>{p.description || "No description provided."}</p>
                  <div className="meta">
                    <span>${Number(p.price).toFixed(2)}</span>
                    <span>Qty: {p.quantity}</span>
                  </div>
                </div>
                <div className="catalog-img">
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.product_name} />
                  ) : (
                    <div className="placeholder">No image</div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
