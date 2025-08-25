// src/services/ChatService.js

const API_URL = import.meta.env.VITE_API_URL || "https://Alg4ret3-FarmaSystem-backend.hf.space";

export const callChatAPI = async (prompt) => {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    throw new Error("Error en la API");
  }

  const data = await response.json();
  return data.response;
};
