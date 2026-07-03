import axios from "axios";

const api = axios.create({
  baseURL: "http://bolao.breskovit.cloud:8080/api",
});

// Header fixo para identificar o cliente nos logs
api.interceptors.request.use((config) => {
  config.headers["X-Client-Id"] = "cliente-electron";
  return config;
});

export const apiService = {
  // GET /api/ — Partida atual (scheduled ou mais recente finalizada)
  getCurrentMatch: async () => {
    const response = await api.get("/");
    return response.data;
  },

  // GET /api/matches — Lista de partidas
  getMatches: async () => {
    const response = await api.get("/matches");
    return response.data;
  },

  // GET /api/matches/:id — Uma partida específica
  getMatchById: async (id) => {
    const response = await api.get(`/matches/${id}`);
    return response.data;
  },

  // POST /api/match?id=:id — Cadastrar/Atualizar palpite
  createOrUpdateBet: async (id, betData) => {
    const response = await api.post(`/match?id=${id}`, betData);
    return response.data;
  },

  // GET /api/ranking — Ranking geral
  getRanking: async () => {
    const response = await api.get("/ranking");
    return response.data;
  },

  // GET /api/countries — Lista de países
  getCountries: async () => {
    const response = await api.get("/countries");
    return response.data;
  },
};

export default api;