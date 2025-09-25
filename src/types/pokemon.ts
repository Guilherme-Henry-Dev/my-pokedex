export type SimplePokemon = {
  name: string;
  url: string;
};

export type Pokemon = {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other?: { 'official-artwork'?: { front_default?: string | null } };
  };
  types: { slot: number; type: { name: string; url: string } }[];
  moves: { move: { name: string } }[];
  abilities: { ability: { name: string; url: string } }[];
};
