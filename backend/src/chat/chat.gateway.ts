import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';

@WebSocketGateway({ cors: { origin: [process.env.FRONTEND_ORIGIN || 'http://localhost:5173'] } })
export class ChatGateway {
  @WebSocketServer() server: Server;
  constructor(private jwt: JwtService, @InjectRepository(Message) private messages: Repository<Message>) {}

  handleConnection(client: Socket) {
    try {
      const token = (client.handshake.headers.authorization || '').split(' ')[1];
      const payload = this.jwt.verify(token, { secret: process.env.JWT_SECRET });
      (client as any).user = { id: payload.sub };
    } catch {
      client.disconnect(true);
    }
  }

  @SubscribeMessage('joinRoom')
  join(@MessageBody() room: string, @ConnectedSocket() c: Socket) { c.join(room); }

  @SubscribeMessage('sendMessage')
  async send(@MessageBody() d: { room: string; content: string }, @ConnectedSocket() c: Socket) {
    const saved = await this.messages.save(this.messages.create({ room: d.room, content: d.content, senderId: (c as any).user.id }));
    this.server.to(d.room).emit('message', { id: saved.id, room: saved.room, content: saved.content, senderId: saved.senderId, createdAt: saved.createdAt.toISOString() });
  }
}

