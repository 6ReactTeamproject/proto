import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { ProjectPosition } from './entities/project-position.entity';
import { ProjectRequiredStack } from './entities/project-required-stack.entity';
import { ProjectLike } from './entities/project-like.entity';
import { ProjectMember } from './entities/project-member.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectsRepository: Repository<Project>,
    @InjectRepository(ProjectPosition)
    private positionsRepository: Repository<ProjectPosition>,
    @InjectRepository(ProjectRequiredStack)
    private requiredStackRepository: Repository<ProjectRequiredStack>,
    @InjectRepository(ProjectLike)
    private likesRepository: Repository<ProjectLike>,
    @InjectRepository(ProjectMember)
    private membersRepository: Repository<ProjectMember>,
  ) {}

  async create(projectData: Partial<Project>, userId: number) {
    const project = this.projectsRepository.create({
      ...projectData,
      createdByUserId: userId,
    });
    const savedProject = await this.projectsRepository.save(project);

    if (projectData['positions']) {
      for (const position of projectData['positions']) {
        await this.positionsRepository.save({
          ...position,
          projectId: savedProject.id,
        });
      }
    }

    if (projectData['requiredStacks']) {
      for (const stack of projectData['requiredStacks']) {
        await this.requiredStackRepository.save({
          ...stack,
          projectId: savedProject.id,
        });
      }
    }

    return this.findOne(savedProject.id);
  }

  async findAll() {
    return this.projectsRepository.find({
      relations: ['creator', 'positions', 'requiredStacks', 'likes'],
    });
  }

  async findOne(id: number) {
    return this.projectsRepository.findOne({
      where: { id },
      relations: [
        'creator',
        'positions',
        'requiredStacks',
        'likes',
        'members',
        'members.user',
      ],
    });
  }

  async update(id: number, projectData: Partial<Project>) {
    await this.projectsRepository.update(id, projectData);
    return this.findOne(id);
  }

  async toggleLike(projectId: number, userId: number) {
    const existing = await this.likesRepository.findOne({
      where: { projectId, userId },
    });

    if (existing) {
      await this.likesRepository.remove(existing);
      return { liked: false };
    } else {
      await this.likesRepository.save({ projectId, userId });
      return { liked: true };
    }
  }

  async getLikeCount(projectId: number): Promise<number> {
    return this.likesRepository.count({ where: { projectId } });
  }
}

