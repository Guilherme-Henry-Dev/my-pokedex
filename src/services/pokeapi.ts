import axios from 'axios';

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2/'
});

export const fetchPokemonList = (limit = 10, offset = 0) =>
  api.get(`pokemon?limit=${limit}&offset=${offset}`);

export const fetchPokemonByUrl = (url: string) => api.get(url);

export const fetchPokemonByName = (name: string) => api.get(`pokemon/${name}`);

export const fetchAbilityByUrl = (url: string) => api.get(url);

export default api;
