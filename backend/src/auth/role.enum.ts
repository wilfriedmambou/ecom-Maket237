// src/auth/role.enum.ts
import { ApiProperty } from '@nestjs/swagger';

export enum Role { 
  USER = 'USER', 
  ADMIN = 'ADMIN' 
}

// Swagger documentation for Role enum
export class RoleDto {
  @ApiProperty({ 
    description: 'User role in the system', 
    enum: Role,
    example: Role.USER,
    type: String
  })
  role: Role;
}