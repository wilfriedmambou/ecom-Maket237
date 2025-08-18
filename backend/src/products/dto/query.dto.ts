import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class PaginationQueryDto {
  @IsInt()
  @Min(1)
  @IsOptional()
  page: number = 1;

  @IsInt()
  @Min(1)
  @IsOptional()
  limit: number = 12;

  @IsString()
  @IsOptional()
  @IsIn(['id', 'name', 'price', 'createdAt', 'updatedAt'])
  sortBy: string = 'createdAt';

  @IsString()
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder: 'ASC' | 'DESC' = 'DESC';
}

export class SearchQueryDto {
  @IsString()
  q: string;
}

