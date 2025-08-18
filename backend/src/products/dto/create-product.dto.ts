import { IsInt, IsNumber, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @MinLength(5)
  description: string;

  @IsInt()
  @Min(0)
  quantity: number;

  @IsNumber()
  @IsPositive()
  price: number;
}

