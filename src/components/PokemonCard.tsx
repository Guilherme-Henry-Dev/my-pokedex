import React from 'react';
import styled from 'styled-components';
import type { Pokemon } from '../types/pokemon';
import { Link } from 'react-router-dom';

const Card = styled(Link)`
  display:flex;
  flex-direction:column;
  align-items:center;
  padding:16px;
  background: ${({theme}) => theme.colors.surface};
  border-radius: ${({theme}) => theme.radii.card};
  box-shadow: 0 6px 12px rgba(0,0,0,0.08);
  border: 2px solid ${({theme}) => theme.colors.accent}22;
  text-align:center;
  transition: transform .15s ease;
  &:hover{ transform: translateY(-6px); }
`;

const Name = styled.h3`
  margin:8px 0 0;
  font-family: 'Press Start 2P', monospace;
  font-size: 12px;
  text-transform: capitalize;
`;

const Sprite = styled.img`
  width: 96px;
  height: 96px;
  object-fit: contain;
  filter: drop-shadow(0 6px 12px rgba(0,0,0,0.12));
`;

const PokemonCard: React.FC<{ pokemon: Pokemon }> = ({ pokemon }) => {
  const img = pokemon.sprites.other?.['official-artwork']?.front_default ?? pokemon.sprites.front_default;
  return (
    <Card to={`/pokemon/${pokemon.name}`} aria-label={`Ver detalhes de ${pokemon.name}`}>
      <Sprite src={img ?? '/fallback.png'} alt={pokemon.name} />
      <Name>{pokemon.name}</Name>
    </Card>
  );
};

export default PokemonCard;
