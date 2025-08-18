// src/chat/chat.gateway.ts
import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ChatService } from './chat.service';

@WebSocketGateway({ cors: { origin: [process.env.FRONTEND_ORIGIN || 'http://localhost:5173'] } })
export class ChatGateway {
  @WebSocketServer() server: Server;
  constructor(private jwt: JwtService, private chat: ChatService) {}

  handleConnection(client: Socket) {
    try {
      const token = (client.handshake.headers.authorization || '').split(' ')[1];
      const payload = this.jwt.verify(token, { secret: process.env.JWT_SECRET });
      (client as any).user = { id: payload.sub };
    } catch { client.disconnect(true); }
  }

  @SubscribeMessage('joinRoom') join(@MessageBody() room: string, @ConnectedSocket() c: Socket) { c.join(room); }
  @SubscribeMessage('leaveRoom') leave(@MessageBody() room: string, @ConnectedSocket() c: Socket) { c.leave(room); }

  @SubscribeMessage('sendMessage')
  async send(@MessageBody() d: { room: string; content: string }, @ConnectedSocket() c: Socket) {
    const saved = await this.chat.save((c as any).user.id, d.room, d.content);
    this.server.to(d.room).emit('message', { id: saved.id, room: saved.room, content: saved.content, senderId: saved.senderId, createdAt: saved.createdAt.toISOString() });
  }
}