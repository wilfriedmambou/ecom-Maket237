// src/auth/dto/register.dto.ts
import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto { 
  @ApiProperty({ 
    description: 'User full name', 
    example: 'John Doe',
    type: String,
    minLength: 2
  })
  @IsString() 
  @MinLength(2) 
  name: string; 

  @ApiProperty({ 
    description: 'User email address', 
    example: 'john.doe@example.com',
    type: String 
  })
  @IsEmail() 
  email: string; 

  @ApiProperty({ 
    description: 'User password (minimum 6 characters)', 
    example: 'password123',
    type: String,
    minLength: 6
  })
  @IsString() 
  @MinLength(6) 
  password: string; 
}