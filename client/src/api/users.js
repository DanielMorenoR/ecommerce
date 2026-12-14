import axios from "axios";
import { URL } from "../config";

export const loginUser = (email, password) =>
  axios.post(`${URL}/users/login`, { email, password });

export const registerUser = (email, password) =>
  axios.post(`${URL}/users/register`, { email, password });

export const verifyToken = () =>
  axios.get(`${URL}/users/verify_token`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
