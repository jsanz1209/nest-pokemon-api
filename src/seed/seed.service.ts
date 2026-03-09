import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';
import { Pokemon } from 'src/pokemon/entities/pokemon.entity';
import { PokeApiResponse } from 'src/pokemon/interfaces/poke-api-response';
import { PokemonService } from 'src/pokemon/pokemon.service';

@Injectable()
export class SeedService {
  private readonly axios: AxiosInstance = axios;

  constructor(private readonly pokemonService: PokemonService) {}

  async runSeed() {
    // return this.pokemonService.runSeed();
    const response = await this.axios.get<PokeApiResponse>(
      'https://pokeapi.co/api/v2/pokemon?limit=5000',
    );
    const results = response.data.results;

    const pokemonToInsert: Partial<Pokemon>[] = results.map(
      (result, index) => ({
        name: result.name,
        no: index + 1,
      }),
    );

    return this.pokemonService.runSeed(pokemonToInsert);
  }
}
