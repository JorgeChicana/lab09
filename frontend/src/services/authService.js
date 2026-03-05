import axios from "axios";

export const registerUser = async (name, email, password) => {
  const API_URL = "http://localhost:3000";
  const response = await axios.post(`${API_URL}/register`, {
    name,
    email,
    password,
  });

  return response.data;
};
