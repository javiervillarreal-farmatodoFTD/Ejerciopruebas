import { test, expect } from '@playwright/test';
import { PokemonService } from '../../../integrations-test/services/pokeAPIS.service';
import { PokemonUtils } from '../../../integrations-test/utils/pokeAPIS.utils';
import expectedWeights from '../../../integrations-test/fixtures/pokemon.json';

test('Validar evoluciones de Squirtle ordenadas alfabeticamente', async ({ request }) => {
  const service = new PokemonService();

  const evolutionNames = await service.getEvolutionChain(request, 'squirtle');
  const pokemons = await service.getPokemonWeights(request, evolutionNames);

  const sorted = PokemonUtils.sortAlphabetically(pokemons);

  expect(sorted.length).toBeGreaterThan(0);
  expect(sorted).toEqual(expectedWeights);
  console.log('Pokémon ordenados alfabéticamente:');
  sorted.forEach(p => console.log(`${p.name}: ${p.weight}`));
});