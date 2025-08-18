// src/products/dto/create-product.dto.ts
import { IsInt, IsNumber, IsPositive, IsString, Min, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ 
    description: 'Product name', 
    example: 'iPhone 15 Pro',
    type: String,
    minLength: 2
  })
  @IsString() 
  @MinLength(2) 
  name: string;

  @ApiProperty({ 
    description: 'Product description', 
    example: 'Latest iPhone with advanced features and premium design',
    type: String,
    minLength: 5
  })
  @IsString() 
  @MinLength(5) 
  description: string;

  @ApiProperty({ 
    description: 'Available quantity in stock', 
    example: 50,
    type: Number,
    minimum: 0
  })
  @IsInt() 
  @Min(0) 
  quantity: number;

  @ApiProperty({ 
    description: 'Product price in currency units', 
    example: 999.99,
    type: Number,
    minimum: 0
  })
  @IsNumber() 
  @IsPositive() 
  price: number;
}