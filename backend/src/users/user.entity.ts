// src/users/user.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../auth/role.enum';
import { Product } from '../products/product.entity';
import { Message } from '../chat/message.entity';

@Entity('users')
export class User {
  @ApiProperty({ 
    description: 'Unique user identifier', 
    example: 1,
    type: Number 
  })
  @PrimaryGeneratedColumn() 
  id: number;

  @ApiProperty({ 
    description: 'User full name', 
    example: 'John Doe',
    type: String
  })
  @Column() 
  name: string;

  @ApiProperty({ 
    description: 'User email address (unique)', 
    example: 'john.doe@example.com',
    type: String
  })
  @Column({ unique: true }) 
  email: string;

  @ApiProperty({ 
    description: 'Hashed user password', 
    example: 'hashed_password_string',
    type: String
  })
  @Column() 
  passwordHash: string;

  @ApiProperty({ 
    description: 'User role in the system', 
    example: Role.USER,
    enum: Role,
    default: Role.USER
  })
  @Column({ type: 'enum', enum: Role, default: Role.USER }) 
  role: Role;

  @ApiProperty({ 
    description: 'User account creation timestamp', 
    example: '2024-01-15T10:30:00Z',
    type: Date
  })
  @CreateDateColumn() 
  createdAt: Date;

  @ApiProperty({ 
    description: 'User account last update timestamp', 
    example: '2024-01-15T10:30:00Z',
    type: Date
  })
  @UpdateDateColumn() 
  updatedAt: Date;

  @ApiProperty({ 
    description: 'Products created by this user', 
    type: [Product],
    required: false
  })
  @OneToMany(() => Product, p => p.owner) 
  products: Product[];

  @ApiProperty({ 
    description: 'Chat messages sent by this user', 
    type: [Message],
    required: false
  })
  @OneToMany(() => Message, m => m.sender) 
  messages: Message[];
}