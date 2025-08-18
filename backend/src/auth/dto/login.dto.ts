// src/auth/dto/login.dto.ts
import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto { 
  @ApiProperty({ 
    description: 'User email address', 
    example: 'user@example.com',
    type: String 
  })
  @IsEmail() 
  email: string; 

  @ApiProperty({ 
    description: 'User password', 
    example: 'password123',
    type: String,
    minLength: 1
  })
  @IsString() 
  @MinLength(1) 
  password: string; 
}