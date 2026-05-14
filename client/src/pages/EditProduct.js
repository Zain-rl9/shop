import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { ProductsAPI } from "../api";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => { ProductsAPI.get(id).then(setProduct); }, [id]);

  if (!product) return <p>Loading...</p>;
  return (
    <div>
      <h1>Edit Product</h1>
      <ProductForm
        initial={product}
        submitLabel="Update Product"
        onSubmit={async (data) => {
          await ProductsAPI.update(id, data);
          navigate("/products");
        }}
      />
    </div>
  );
}
