import axios from "axios";
import { API_KEY } from "../config";

const key = API_KEY;
const base = 'https://api.themoviedb.org/3';
const image_url = 'https://image.tmdb.org/t/p/w500';

export function PosterUrl(filme) {
    if (!filme || !filme.poster_path) {
        return "https://placehold.co/150x225?text=Sem+Imagem";
    }
    return `${image_url}${filme.poster_path}`;
}

const api = axios.create({
    baseURL: base,
    params: {
        api_key: key,
        language: 'pt-BR'
    }
});

async function Buscar(query, page = 1) {
    try {
        const response = await api.get('search/movie', { 
            params: { query, page } 
        });
        return {
            results: response.data.results,
            total_pages: response.data.total_pages
        };
    } catch (error) {
        console.error("Erro ao buscar filmes:", error);
        return { results: [], total_pages: 1 };
    }
}

async function Detalhes(id) {
    try {
        const response = await api.get(`movie/${id}`);
        return response.data;
    } catch (error) {
        console.error("Erro ao carregar detalhes do filme:", error);
        return null;
    }
}

export { Buscar, Detalhes };
export default api;
