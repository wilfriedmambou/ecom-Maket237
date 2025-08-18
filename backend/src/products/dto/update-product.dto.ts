// src/products/dto/update-product.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty } from '@nestjs/swagger';
import { CreateProductDto } from './create-product.dto';

export class UpdateProductDto extends PartialType(CreateProductDto) {
  @ApiProperty({ 
    description: 'Product name (optional)', 
    example: 'iPhone 15 Pro',
    type: String,
    minLength: 2,
    required: false
  })
  name?: string;

  @ApiProperty({ 
    description: 'Product description (optional)', 
    example: 'Latest iPhone with advanced features and premium design',
    type: String,
    minLength: 5,
    required: false
  })
  description?: string;

  @ApiProperty({ 
    description: 'Available quantity in stock (optional)', 
    example: 50,
    type: Number,
    minimum: 0,
    required: false
  })
  quantity?: number;

  @ApiProperty({ 
    description: 'Product price in currency units (optional)', 
    example: 999.99,
    type: Number,
    minimum: 0,
    required: false
  })
  price?: number;
}