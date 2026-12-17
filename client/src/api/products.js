import axios from "axios";
import { URL } from "../config";

export const updateProduct = (product) =>
  axios.post(`${URL}/products/update`, product, auth());
const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

export const getProducts = () => axios.get(`${URL}/products/find_all`);

export const deleteProduct = (id) =>
  axios.post(`${URL}/products/delete`, { _id: id }, auth());

export const createProduct = (product) =>
  axios.post(`${URL}/products/create`, product, auth());
