import React from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { ProductsAPI } from "../api";

export default function AddProduct() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Add Product</h1>
      <ProductForm
        submitLabel="Create Product"
        onSubmit={async (data) => {
          await ProductsAPI.create(data);
          navigate("/products");
        }}
      />
    </div>
  );
}
