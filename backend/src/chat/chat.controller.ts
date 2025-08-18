// src/chat/chat.controller.ts (optionnel REST)
import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiQuery, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ChatService } from './chat.service';

@ApiTags('Chat')
@Controller('chat')
export class ChatController {
  constructor(private chat: ChatService) {}

  @Get('messages')
  @ApiOperation({ summary: 'Get chat messages', description: 'Retrieve recent chat messages for a specific room' })
  @ApiQuery({ name: 'room', required: true, description: 'Chat room identifier' })
  @ApiResponse({ status: 200, description: 'Chat messages retrieved successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - missing room parameter' })
  async messages(@Query('room') room: string) {
    const items = await this.chat.recent(room);
    return items.map(m => ({ ...m, createdAt: m.createdAt.toISOString() }));
  }
}