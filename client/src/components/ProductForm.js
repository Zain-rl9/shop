import React, { useState } from "react";

export default function ProductForm({ initial = {}, onSubmit, submitLabel = "Save" }) {
  const [form, setForm] = useState({
    product_name: initial.product_name || "",
    description: initial.description || "",
    price: initial.price ?? "",
    quantity: initial.quantity ?? "",
    image_url: initial.image_url || "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.product_name.trim()) e.product_name = "Product name is required";
    if (form.price === "" || isNaN(Number(form.price)) || Number(form.price) < 0) e.price = "Valid price required";
    if (form.quantity === "" || isNaN(Number(form.quantity)) || Number(form.quantity) < 0) e.quantity = "Valid quantity required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Product Name *</label>
        <input value={form.product_name} onChange={update("product_name")} />
        {errors.product_name && <small className="error">{errors.product_name}</small>}
      </div>
      <div className="field">
        <label>Description</label>
        <textarea rows="4" value={form.description} onChange={update("description")} />
      </div>
      <div className="row">
        <div className="field">
          <label>Price *</label>
          <input type="number" step="0.01" value={form.price} onChange={update("price")} />
          {errors.price && <small className="error">{errors.price}</small>}
        </div>
        <div className="field">
          <label>Quantity *</label>
          <input type="number" value={form.quantity} onChange={update("quantity")} />
          {errors.quantity && <small className="error">{errors.quantity}</small>}
        </div>
      </div>
      <div className="field">
        <label>Image URL</label>
        <input value={form.image_url} onChange={update("image_url")} placeholder="https://..." />
        {form.image_url && (
          <img src={form.image_url} alt="preview" className="preview" onError={(e) => (e.target.style.display = "none")} />
        )}
      </div>
      <button className="btn-primary" disabled={submitting}>{submitting ? "Saving..." : submitLabel}</button>
    </form>
  );
}
