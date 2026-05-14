import axios from "axios";
const api = axios.create({ baseURL: "http://localhost:5000/api" });

export const getProducts   = ()        => api.get("/products").then(r => r.data);
export const getProduct    = (id)      => api.get(`/products/${id}`).then(r => r.data);
export const createProduct = (data)    => api.post("/products", data).then(r => r.data);
export const updateProduct = (id, d)   => api.put(`/products/${id}`, d).then(r => r.data);
export const deleteProduct = (id)      => api.delete(`/products/${id}`).then(r => r.data);
