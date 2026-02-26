import { test, expect } from '@playwright/test';

test('prueba pokeAPI Squirtle', async ({ request }) => {
  const baseURL = 'https://pokeapi.co/api/v2/pokemon/';
  const response = await request.get(`${baseURL}squirtle`);
  expect(response.status()).toBe(200);
  const data = await response.json();
  const espurl = data.species.url;
  const espResponse = await request.get(espurl);
  expect(espResponse.status()).toBe(200);
  const espData = await espResponse.json();
  const evolurl = espData.evolution_chain.url;
  const evolResponse = await request.get(evolurl);
  expect(evolResponse.status()).toBe(200);
  const evolData = await evolResponse.json();
  const evolunames: string[] = [];
  function extcevloles(chain: any) {
    evolunames.push(chain.species.name);
    if (chain.evolves_to.length > 0) {
      extcevloles(chain.evolves_to[0]);
    }
  }
  extcevloles(evolData.chain);
  const pokepeso: { name: string; peso: number }[] = [];
  for (const name of evolunames) {
    const pokeResponse = await request.get(`${baseURL}${name}`);
    expect(pokeResponse.status()).toBe(200);
    const pokeData = await pokeResponse.json();
    pokepeso.push({ name: pokeData.name, peso: pokeData.weight });
  }
  function ordenaNonativo (arr: { name: string; peso: number }[]) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j].name.localeCompare(arr[j + 1].name) > 0) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
  }
 ordenaNonativo(pokepeso);
  console.log('Pokémon ordenados alfabeticamente:');
  pokepeso.forEach(pokemon => {
    console.log(`${pokemon.name}: ${pokemon.peso}`);
  });
});