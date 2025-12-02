// config/axios.ts
import axios from "axios";

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default instance;
