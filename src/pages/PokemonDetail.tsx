import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { fetchPokemonByName, fetchAbilityByUrl } from '../services/pokeapi';
import type { Pokemon } from '../types/pokemon';

const Container = styled.div`
  padding: 24px;
  max-width: 1000px;
  margin: 0 auto;
`;

const Top = styled.div`
  display:flex;
  gap:24px;
  align-items:center;
  flex-wrap:wrap;
`;

const Image = styled.img` width: 240px; height:240px; object-fit:contain; `;
const Title = styled.h1` font-family: 'Press Start 2P', monospace;`;

const Section = styled.section` margin-top:16px; background:${({theme})=>theme.colors.surface}; padding:16px; border-radius:12px; `;

const Ability = styled.div` margin-bottom:12px; `;

export default function PokemonDetail(){
  const { name } = useParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [abilitiesText, setAbilitiesText] = useState<Record<string,string>>({});

  useEffect(() => {
    if (!name) return;
    (async () => {
      const res = await fetchPokemonByName(name);
      setPokemon(res.data);
      const abilities = res.data.abilities;
      const abilityEntries = await Promise.all(
        abilities.map(a => fetchAbilityByUrl(a.ability.url).then(r => r.data))
      );
      const map: Record<string,string> = {};
      abilityEntries.forEach((a:any) => {
        const en = a.effect_entries.find((e:any)=> e.language.name === 'en') || a.flavor_text_entries.find((e:any)=> e.language.name === 'en');
        map[a.name ?? a.effect_changes?.ability?.name ?? ''] = en?.short_effect ?? en?.effect ?? 'Descrição não disponível';
      });
      setAbilitiesText(map);
    })();
  }, [name]);

  if (!pokemon) return <Container>Carregando...</Container>;

  const img = pokemon.sprites.other?.['official-artwork']?.front_default ?? pokemon.sprites.front_default;

  return (
    <Container>
      <Link to="/">← Voltar</Link>
      <Top>
        <Image src={img ?? '/fallback.png'} alt={pokemon.name} />
        <div>
          <Title>{pokemon.name}</Title>
          <div>Tipos: {pokemon.types.map(t=>t.type.name).join(', ')}</div>
          <div>ID: #{pokemon.id}</div>
        </div>
      </Top>

      <Section>
        <h3>Habilidades</h3>
        {pokemon.abilities.map(a => (
          <Ability key={a.ability.name}>
            <strong style={{textTransform:'capitalize'}}>{a.ability.name}</strong>
            <div style={{marginTop:6,fontSize:14}}>{abilitiesText[a.ability.name] ?? 'Carregando descrição...'}</div>
          </Ability>
        ))}
      </Section>

      <Section>
        <h3>Movimentos (principais)</h3>
        <ul style={{maxHeight:200,overflow:'auto'}}>
          {pokemon.moves.slice(0,20).map(m => <li key={m.move.name} style={{textTransform:'capitalize'}}>{m.move.name}</li>)}
        </ul>
      </Section>
    </Container>
  );
}
