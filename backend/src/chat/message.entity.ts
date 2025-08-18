import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, Index } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  content: string;

  @Index()
  @Column()
  room: string;

  @ManyToOne(() => User, (u) => u.messages, { onDelete: 'CASCADE' })
  sender: User;

  @Column()
  senderId: number;

  @CreateDateColumn()
  createdAt: Date;
}

