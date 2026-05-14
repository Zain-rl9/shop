export default function ProductList({ products, onEdit, onDelete }) {
  if (!products.length) return <div className="card empty">No products yet.</div>;
  return (
    <div className="grid">
      {products.map(p => (
        <div key={p.id} className="card product">
          <h4>{p.product_name}</h4>
          <p>{p.description || "No description"}</p>
          <div className="row">
            <button className="btn" onClick={() => onEdit(p)}>Edit</button>
            <button className="btn danger" onClick={() => {
              if (window.confirm(`Delete "${p.product_name}"?`)) onDelete(p.id);
            }}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
