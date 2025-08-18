// src/chat/message.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, Index } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/user.entity';

@Entity('messages')
export class Message {
  @ApiProperty({ 
    description: 'Unique message identifier', 
    example: 1,
    type: Number 
  })
  @PrimaryGeneratedColumn() 
  id: number;

  @ApiProperty({ 
    description: 'Message content', 
    example: 'Hello, how can I help you?',
    type: String
  })
  @Column() 
  content: string;

  @ApiProperty({ 
    description: 'Chat room identifier', 
    example: 'general',
    type: String
  })
  @Index() 
  @Column() 
  room: string;

  @ApiProperty({ 
    description: 'User who sent the message', 
    type: User
  })
  @ManyToOne(() => User, u => u.messages, { onDelete: 'CASCADE' }) 
  sender: User;

  @ApiProperty({ 
    description: 'ID of the user who sent the message', 
    example: 1,
    type: Number
  })
  @Column() 
  senderId: number;

  @ApiProperty({ 
    description: 'Message creation timestamp', 
    example: '2024-01-15T10:30:00Z',
    type: Date
  })
  @CreateDateColumn() 
  createdAt: Date;
}