import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UserTechStack } from './entities/user-tech-stack.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(UserTechStack)
    private techStackRepository: Repository<UserTechStack>,
  ) {}

  async create(userData: Partial<User>): Promise<User> {
    const user = this.usersRepository.create(userData);
    return this.usersRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find({
      relations: ['techStacks'],
    });
  }

  async findOne(id: number): Promise<User> {
    return this.usersRepository.findOne({
      where: { id },
      relations: ['techStacks'],
    });
  }

  async findByEmail(email: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { email },
      relations: ['techStacks'],
    });
  }

  async findByGithubUsername(username: string): Promise<User> {
    return this.usersRepository.findOne({
      where: { githubUsername: username },
      relations: ['techStacks'],
    });
  }

  async update(id: number, userData: Partial<User>): Promise<User> {
    await this.usersRepository.update(id, userData);
    return this.findOne(id);
  }

  async addTechStack(userId: number, techStack: Partial<UserTechStack>) {
    const stack = this.techStackRepository.create({
      ...techStack,
      userId,
    });
    return this.techStackRepository.save(stack);
  }

  async getCompletedProjectCount(userId: number): Promise<number> {
    const result = await this.usersRepository
      .createQueryBuilder('user')
      .leftJoin('user.projectMemberships', 'member')
      .leftJoin('member.project', 'project')
      .where('user.id = :userId', { userId })
      .andWhere('project.status = :status', { status: 'DONE' })
      .getCount();
    return result;
  }
}

