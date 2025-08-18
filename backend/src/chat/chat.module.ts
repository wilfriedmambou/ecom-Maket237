import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { Message } from './message.entity';
import { ChatGateway } from './chat.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Message]), JwtModule.register({ secret: process.env.JWT_SECRET })],
  providers: [ChatGateway],
})
export class ChatModule {}

