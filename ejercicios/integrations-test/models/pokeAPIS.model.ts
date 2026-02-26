export interface Pokemon {
  name: string;
  weight: number;
}

export interface EvolutionChain {
  species: {
    name: string;
  };
  evolves_to: EvolutionChain[];
}