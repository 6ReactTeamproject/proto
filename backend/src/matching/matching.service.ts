import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Project, ProjectStatus } from '../projects/entities/project.entity';
import { ProjectRequiredStack } from '../projects/entities/project-required-stack.entity';
import { UserTechStack } from '../users/entities/user-tech-stack.entity';
import { ProjectMember } from '../projects/entities/project-member.entity';
import { UsersService } from '../users/users.service';

interface UserProfileForMatch {
  userId: number;
  primaryLanguage: string;
  techStacks: { techName: string; level: number }[];
  completedProjectCount: number;
}

interface ProjectRequirementForMatch {
  projectId: number;
  requiredLanguage: string | null;
  requiredStacks: { techName: string; requiredLevel: number }[];
}

export interface UserWithScore {
  user: User;
  score: number;
}

export interface ProjectWithScore {
  project: Project;
  score: number;
}

@Injectable()
export class MatchingService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Project)
    private projectsRepository: Repository<Project>,
    @InjectRepository(ProjectRequiredStack)
    private requiredStackRepository: Repository<ProjectRequiredStack>,
    @InjectRepository(UserTechStack)
    private userTechStackRepository: Repository<UserTechStack>,
    @InjectRepository(ProjectMember)
    private projectMemberRepository: Repository<ProjectMember>,
    private usersService: UsersService,
  ) {}

  calculateMatchScore(
    user: UserProfileForMatch,
    project: ProjectRequirementForMatch,
  ): number {
    let score = 0;

    // 1) 언어 일치 보너스
    if (
      project.requiredLanguage &&
      user.primaryLanguage === project.requiredLanguage
    ) {
      score += 20;
    }

    // 2) 기술 스택 일치도
    for (const req of project.requiredStacks) {
      const userStack = user.techStacks.find(
        (s) => s.techName.toLowerCase() === req.techName.toLowerCase(),
      );
      if (userStack) {
        score += 10;
        if (userStack.level >= req.requiredLevel) {
          score += 5;
        }
      }
    }

    // 3) 완료 프로젝트 수 보너스 (경험치)
    const experienceBonus = Math.min(user.completedProjectCount * 2, 20);
    score += experienceBonus;

    // 4) 점수 상한/정규화 (0 ~ 100 사이로 제한)
    if (score > 100) score = 100;
    if (score < 0) score = 0;

    return score;
  }

  async getRecommendedUsersForProject(
    projectId: number,
  ): Promise<UserWithScore[]> {
    const project = await this.projectsRepository.findOne({
      where: { id: projectId },
      relations: ['requiredStacks'],
    });

    if (!project) {
      return [];
    }

    const requiredStacks = project.requiredStacks.map((stack) => ({
      techName: stack.techName,
      requiredLevel: stack.requiredLevel,
    }));

    const projectRequirement: ProjectRequirementForMatch = {
      projectId: project.id,
      requiredLanguage: null, // 필요시 프로젝트에 언어 필드 추가 가능
      requiredStacks,
    };

    const allUsers = await this.usersRepository.find({
      relations: ['techStacks'],
    });

    const usersWithScores: UserWithScore[] = [];

    for (const user of allUsers) {
      const completedProjectCount =
        await this.usersService.getCompletedProjectCount(user.id);

      const userProfile: UserProfileForMatch = {
        userId: user.id,
        primaryLanguage: user.primaryLanguage,
        techStacks: user.techStacks.map((stack) => ({
          techName: stack.techName,
          level: stack.level,
        })),
        completedProjectCount,
      };

      const score = this.calculateMatchScore(userProfile, projectRequirement);

      usersWithScores.push({
        user,
        score,
      });
    }

    return usersWithScores.sort((a, b) => b.score - a.score);
  }

  async getRecommendedProjectsForUser(
    userId: number,
  ): Promise<ProjectWithScore[]> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['techStacks'],
    });

    if (!user) {
      return [];
    }

    const completedProjectCount =
      await this.usersService.getCompletedProjectCount(userId);

    const userProfile: UserProfileForMatch = {
      userId: user.id,
      primaryLanguage: user.primaryLanguage,
      techStacks: user.techStacks.map((stack) => ({
        techName: stack.techName,
        level: stack.level,
      })),
      completedProjectCount,
    };

    const allProjects = await this.projectsRepository.find({
      where: { status: ProjectStatus.RECRUITING },
      relations: ['requiredStacks'],
    });

    const projectsWithScores: ProjectWithScore[] = [];

    for (const project of allProjects) {
      const requiredStacks = project.requiredStacks.map((stack) => ({
        techName: stack.techName,
        requiredLevel: stack.requiredLevel,
      }));

      const projectRequirement: ProjectRequirementForMatch = {
        projectId: project.id,
        requiredLanguage: null,
        requiredStacks,
      };

      const score = this.calculateMatchScore(userProfile, projectRequirement);

      projectsWithScores.push({
        project,
        score,
      });
    }

    return projectsWithScores.sort((a, b) => b.score - a.score);
  }
}

