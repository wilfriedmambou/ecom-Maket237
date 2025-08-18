// src/chat/chat.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';

@Injectable()
export class ChatService {
  constructor(@InjectRepository(Message) private messages: Repository<Message>) {}
  save(senderId: number, room: string, content: string) {
    return this.messages.save(this.messages.create({ senderId, room, content }));
  }
  recent(room: string, take = 50) {
    return this.messages.find({ where: { room }, order: { createdAt: 'DESC' }, take });
  }
}