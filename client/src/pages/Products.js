import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ProductsAPI } from "../api";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const load = (q = "") => {
    setLoading(true);
    ProductsAPI.list(q).then(setProducts).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const onSearch = (e) => {
    e.preventDefault();
    load(search);
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await ProductsAPI.remove(id);
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Products</h1>
        <Link to="/products/new" className="btn-primary">+ Add Product</Link>
      </div>

      <form className="search" onSubmit={onSearch}>
        <input placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <button>Search</button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 ? (
        <p className="muted">No products found.</p>
      ) : (
        <div className="product-list">
          {products.map((p) => (
            <article key={p.id} className="product-card">
              <div className="product-info">
                <h3>{p.product_name}</h3>
                <p>{p.description || "No description"}</p>
                <div className="meta">
                  <span>${Number(p.price).toFixed(2)}</span>
                  <span>Qty: {p.quantity}</span>
                </div>
                <div className="actions">
                  <Link to={`/products/${p.id}/edit`} className="btn">Edit</Link>
                  <button className="btn btn-danger" onClick={() => onDelete(p.id)}>Delete</button>
                </div>
              </div>
              <div className="product-img">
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
    </div>
  );
}
