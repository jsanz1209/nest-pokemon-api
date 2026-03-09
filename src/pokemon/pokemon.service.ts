import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { isValidObjectId, Model } from 'mongoose';
import { Pokemon } from './entities/pokemon.entity';
import { InjectModel } from '@nestjs/mongoose';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PokemonService {
  private defaultLimit: number;

  constructor(
    @InjectModel(Pokemon.name)
    private readonly pokemonModel: Model<Pokemon>,
    private readonly configService: ConfigService,
  ) {
    this.defaultLimit = this.configService.get<number>('pageDefaultLimit')!;
  }

  async create(createPokemonDto: CreatePokemonDto) {
    try {
      const newPokemon = await this.pokemonModel.create(createPokemonDto);
      return newPokemon;
    } catch (error) {
      const moongoseError = error as { code?: number };
      if (moongoseError.code === 11000) {
        throw new ConflictException(
          'A Pokemon with the same "no" already exists.',
        );
      }
      throw new InternalServerErrorException(
        'An error occurred while creating the Pokemon.',
      );
    }
  }

  findAll(queryParams: PaginationDto) {
    const { offset = 0, limit = this.defaultLimit } = queryParams;
    return this.pokemonModel
      .find()
      .limit(limit)
      .skip(offset)
      .sort({ no: 1 })
      .select('-__v');
  }

  async findOne(param: string) {
    const paramNumeric = Number(param);
    let pokemon: Pokemon | null = null;

    if (isValidObjectId(param)) {
      pokemon = await this.pokemonModel.findById(param);
    } else if (isNaN(paramNumeric)) {
      console.log('Searching by name:', param);
      pokemon = await this.pokemonModel.findOne({
        name: new RegExp(`^${param.trim()}$`, 'i'),
      });
    } else {
      pokemon = await this.pokemonModel.findOne({ no: paramNumeric });
    }

    if (pokemon == null) {
      throw new NotFoundException(
        `Pokemon with id, name or no "${param}" not found.`,
      );
    }

    return pokemon;
  }

  async update(term: string, updatePokemonDto: UpdatePokemonDto) {
    const pokemon = await this.findOne(term);

    try {
      await this.pokemonModel.updateOne(
        { _id: pokemon._id },
        { $set: updatePokemonDto },
        { runValidators: true },
      );
    } catch (error) {
      const exists = await this.pokemonModel.exists({
        $or: [{ no: updatePokemonDto.no }, { name: updatePokemonDto.name }],
      });

      if (exists) {
        throw new ConflictException(
          'A Pokemon with the same "no" or "name" already exists.',
        );
      }
    }

    return { ...pokemon.toJSON(), ...updatePokemonDto };
  }

  async remove(id: string) {
    const deleteRows = await this.pokemonModel.deleteOne({
      _id: id,
    });
    if (deleteRows.deletedCount === 0) {
      throw new NotFoundException(`Pokemon with id "${id}" not found.`);
    }
  }

  async runSeed(results: Partial<Pokemon>[]) {
    // borrar colección
    await this.pokemonModel.deleteMany({});

    // insertar datos
    await this.pokemonModel.insertMany(results);

    return 'Seed executed successfully';
  }
}
