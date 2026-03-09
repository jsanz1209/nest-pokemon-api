import { IsPositive, IsOptional } from 'class-validator';

export class PaginationDto {
  @IsPositive({ message: 'The "offset" property must be a positive number.' })
  @IsOptional()
  offset?: number;

  @IsPositive({ message: 'The "limit" property must be a positive number.' })
  @IsOptional()
  limit?: number;
}
