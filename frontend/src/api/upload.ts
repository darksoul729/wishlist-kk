import axios from "axios";

const UPLOAD_URL = "http://localhost:8021/api/upload";

export const uploadFile = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post(UPLOAD_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  // Backend kita return URL dari Cloudinary
  return res.data.url;
};
