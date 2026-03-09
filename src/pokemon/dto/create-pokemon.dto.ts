import { IsInt, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreatePokemonDto {
  @IsString({ message: 'The "name" property must be a string.' })
  @MinLength(2, {
    message: 'The "name" property must be at least 2 characters long.',
  })
  name!: string;

  @IsInt({ message: 'The "no" property must be an integer.' })
  @IsPositive({ message: 'The "no" property must be a positive number.' })
  @Min(1, { message: 'The "no" property must be at least 1.' })
  no!: number;
}
