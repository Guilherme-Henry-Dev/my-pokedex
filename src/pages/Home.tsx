import React, { useEffect } from 'react';
import styled from 'styled-components';
import { usePokemonList } from '../hooks/usePokemon';
import PokemonCard from '../components/PokemonCard';
import Header from '../components/Header';

const Grid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fill,minmax(160px,1fr));
  padding: 24px;
`;

const LoadMore = styled.button`
  margin: 24px auto;
  display:block;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  cursor: pointer;
  font-weight: 600;
`;

const Home: React.FC = () => {
  const { pokemons, loadMore, loading, hasMore } = usePokemonList();

  useEffect(() => { loadMore(); }, []); 

  return (
    <>
      <Header />
      <Grid>
        {pokemons.map(p => <PokemonCard key={p.id} pokemon={p} />)}
      </Grid>
      {hasMore && (
        <LoadMore onClick={loadMore} disabled={loading}>
          {loading ? 'Carregando...' : 'Carregar mais'}
        </LoadMore>
      )}
    </>
  );
};

export default Home;
