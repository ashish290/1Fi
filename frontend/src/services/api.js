import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getAllProducts = async () => {
    const response = await api.get('/products');
    return response.data;
};

export const getProductBySlug = async (slug) => {
    const response = await api.get(`/products/${slug}`);
    return response.data;
};

export default api;
