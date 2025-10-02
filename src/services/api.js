import axios from "axios";

const API_URL = "http://banned.mbs-edu.uz/api"; // backend manzili

// Taqiqlangan manbalar izlash
export const searchBanned = async (query) => {
    return axios.get(`${API_URL}/banned-info`, {
        params: { q: query }
    });
};

// Konstitutsiya moddalari olish
export const getConstitution = async () => {
    return axios.get(`${API_URL}/constitution`);
};