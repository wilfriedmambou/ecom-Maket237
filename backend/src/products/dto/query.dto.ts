// src/products/dto/query.dto.ts
import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationQueryDto {
  @ApiProperty({ 
    description: 'Page number for pagination', 
    example: 1,
    type: Number,
    minimum: 1,
    required: false,
    default: 1
  })
  @IsInt() 
  @Min(1) 
  @IsOptional() 
  page = 1;

  @ApiProperty({ 
    description: 'Number of items per page', 
    example: 12,
    type: Number,
    minimum: 1,
    required: false,
    default: 12
  })
  @IsInt() 
  @Min(1) 
  @IsOptional() 
  limit = 12;

  @ApiProperty({ 
    description: 'Field to sort by', 
    example: 'createdAt',
    enum: ['id','name','price','createdAt','updatedAt'],
    required: false,
    default: 'createdAt'
  })
  @IsString() 
  @IsOptional() 
  @IsIn(['id','name','price','createdAt','updatedAt']) 
  sortBy = 'createdAt';

  @ApiProperty({ 
    description: 'Sort order', 
    example: 'DESC',
    enum: ['ASC','DESC'],
    required: false,
    default: 'DESC'
  })
  @IsString() 
  @IsOptional() 
  @IsIn(['ASC','DESC']) 
  sortOrder: 'ASC'|'DESC' = 'DESC';
}

export class SearchQueryDto { 
  @ApiProperty({ 
    description: 'Search query string', 
    example: 'iPhone',
    type: String,
    required: true
  })
  @IsString() 
  q: string; 
}