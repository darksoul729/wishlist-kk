import axios from "axios";

const API_URL = "http://localhost:8021/api/wishlist";

export const getWishlist = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// ✅ ubah di sini: terima object lengkap, bukan string
export const addWishlist = async (wishlist: {
  title: string;
  image?: string;
  link?: string;
  status?: string;
}) => {
  const res = await axios.post(API_URL, wishlist);
  return res.data;
};

export const updateWishlist = async (
  id: number,
  wishlist: {
    title?: string;
    image?: string;
    link?: string;
    status?: string;
  }
) => {
  const res = await axios.put(`${API_URL}/${id}`, wishlist);
  return res.data;
};

export const deleteWishlist = async (id: number) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};
