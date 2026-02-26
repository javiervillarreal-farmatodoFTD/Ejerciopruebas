import { APIRequestContext } from '@playwright/test';
import { Pokemon, EvolutionChain } from '../models/pokeAPIS.model';

export class PokemonService {
  private baseURL = 'https://pokeapi.co/api/v2/pokemon/';

  async getPokemon(request: APIRequestContext, name: string) {
    const response = await request.get(`${this.baseURL}${name}`);
    if (response.status() !== 200) {
      throw new Error(`Error obteniendo pokemon ${name}`);
    }
    return response.json();
  }

  async getEvolutionChain(request: APIRequestContext, pokemonName: string): Promise<string[]> {
    const pokemonData = await this.getPokemon(request, pokemonName);
    const speciesResponse = await request.get(pokemonData.species.url);
    const speciesData = await speciesResponse.json();
    const evolutionResponse = await request.get(speciesData.evolution_chain.url);
    const evolutionData = await evolutionResponse.json();

    const names: string[] = [];

    const extract = (chain: EvolutionChain) => {
      names.push(chain.species.name);
      if (chain.evolves_to.length > 0) {
        extract(chain.evolves_to[0]);
      }
    };

    extract(evolutionData.chain);

    return names;
  }

  async getPokemonWeights(
    request: APIRequestContext,
    names: string[]
  ): Promise<Pokemon[]> {
    const results: Pokemon[] = [];

    for (const name of names) {
      const data = await this.getPokemon(request, name);
      results.push({
        name: data.name,
        weight: data.weight,
      });
    }

    return results;
  }
}