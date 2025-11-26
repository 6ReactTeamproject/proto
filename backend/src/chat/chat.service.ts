import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChatRoom } from './entities/chat-room.entity';
import { ChatMessage } from './entities/chat-message.entity';
import { Project } from '../projects/entities/project.entity';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(ChatRoom)
    private chatRoomRepository: Repository<ChatRoom>,
    @InjectRepository(ChatMessage)
    private chatMessageRepository: Repository<ChatMessage>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  async getOrCreateChatRoom(projectId: number): Promise<ChatRoom> {
    let room = await this.chatRoomRepository.findOne({
      where: { projectId },
    });

    if (!room) {
      room = this.chatRoomRepository.create({ projectId });
      room = await this.chatRoomRepository.save(room);
    }

    return room;
  }

  async createMessage(
    chatRoomId: number,
    senderUserId: number,
    content: string,
    originalLanguage: string = 'ko',
  ): Promise<ChatMessage> {
    const message = this.chatMessageRepository.create({
      chatRoomId,
      senderUserId,
      content,
      originalLanguage,
    });
    return this.chatMessageRepository.save(message);
  }

  async getMessages(chatRoomId: number, limit: number = 50) {
    return this.chatMessageRepository.find({
      where: { chatRoomId },
      relations: ['sender'],
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }
}

