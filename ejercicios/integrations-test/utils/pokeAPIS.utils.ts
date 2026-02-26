import { Pokemon } from '../models/pokeAPIS.model';

export class PokemonUtils {
  static sortAlphabetically(pokemons: Pokemon[]): Pokemon[] {
    return [...pokemons].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }
}