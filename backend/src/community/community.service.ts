import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';

@Injectable()
export class CommunityService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async create(postData: Partial<Post>, authorId: number) {
    const post = this.postsRepository.create({
      ...postData,
      authorId,
    });
    return this.postsRepository.save(post);
  }

  async findAll() {
    return this.postsRepository.find({
      relations: ['author'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number) {
    return this.postsRepository.findOne({
      where: { id },
      relations: ['author'],
    });
  }

  async update(id: number, postData: Partial<Post>, authorId: number) {
    const post = await this.postsRepository.findOne({
      where: { id, authorId },
    });
    if (!post) {
      throw new Error('Post not found');
    }
    Object.assign(post, postData);
    return this.postsRepository.save(post);
  }

  async delete(id: number, authorId: number) {
    const post = await this.postsRepository.findOne({
      where: { id, authorId },
    });
    if (!post) {
      throw new Error('Post not found');
    }
    return this.postsRepository.remove(post);
  }
}

