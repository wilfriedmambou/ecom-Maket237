// src/products/product.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/user.entity';

@Entity('products')
export class Product {
  @ApiProperty({ 
    description: 'Unique product identifier', 
    example: 1,
    type: Number 
  })
  @PrimaryGeneratedColumn() 
  id: number;

  @ApiProperty({ 
    description: 'Product name', 
    example: 'iPhone 15 Pro',
    type: String,
    maxLength: 255
  })
  @Index() 
  @Column({ length: 255 }) 
  name: string;

  @ApiProperty({ 
    description: 'Product description', 
    example: 'Latest iPhone with advanced features and premium design',
    type: String
  })
  @Column({ type: 'text' }) 
  description: string;

  @ApiProperty({ 
    description: 'Available quantity in stock', 
    example: 50,
    type: Number,
    default: 0
  })
  @Column({ type: 'int', default: 0 }) 
  quantity: number;

  @ApiProperty({ 
    description: 'Product price in currency units', 
    example: '999.99',
    type: String
  })
  @Column({ type: 'decimal', precision: 10, scale: 2 }) 
  price: string;

  @ApiProperty({ 
    description: 'Product creation timestamp', 
    example: '2024-01-15T10:30:00Z',
    type: Date
  })
  @CreateDateColumn() 
  createdAt: Date;

  @ApiProperty({ 
    description: 'Product last update timestamp', 
    example: '2024-01-15T10:30:00Z',
    type: Date
  })
  @UpdateDateColumn() 
  updatedAt: Date;

  @ApiProperty({ 
    description: 'Product owner (user who created it)', 
    type: User,
    required: false
  })
  @ManyToOne(() => User, u => u.products, { nullable: true, onDelete: 'SET NULL' }) 
  owner: User | null;

  @ApiProperty({ 
    description: 'Product owner ID', 
    example: 1,
    type: Number,
    required: false
  })
  @Column({ nullable: true }) 
  ownerId: number | null;
}