import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @UseGuards(JwtAuthGuard)
  @Get('rooms/:projectId')
  async getChatRoom(@Param('projectId') projectId: string) {
    return this.chatService.getOrCreateChatRoom(+projectId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('rooms/:projectId/messages')
  async getMessages(@Param('projectId') projectId: string) {
    const room = await this.chatService.getOrCreateChatRoom(+projectId);
    return this.chatService.getMessages(room.id);
  }
}

