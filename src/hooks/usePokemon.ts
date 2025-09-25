import { useState } from 'react';
import { fetchPokemonList, fetchPokemonByUrl } from '../services/pokeapi';
import type { Pokemon } from '../types/pokemon';

export const usePokemonList = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const res = await fetchPokemonList(10, offset);
      const results = res.data.results as { name: string; url: string }[];

      const details = await Promise.all(results.map(r => fetchPokemonByUrl(r.url).then(d => d.data as Pokemon)));
      setPokemons(prev => [...prev, ...details]);
      setOffset(prev => prev + results.length);
      if (!res.data.next) setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  return { pokemons, loadMore, loading, hasMore };
};
