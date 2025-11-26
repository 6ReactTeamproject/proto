import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatchingService } from './matching.service';
import { MatchingController } from './matching.controller';
import { User } from '../users/entities/user.entity';
import { Project } from '../projects/entities/project.entity';
import { ProjectRequiredStack } from '../projects/entities/project-required-stack.entity';
import { UserTechStack } from '../users/entities/user-tech-stack.entity';
import { ProjectMember } from '../projects/entities/project-member.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Project,
      ProjectRequiredStack,
      UserTechStack,
      ProjectMember,
    ]),
    UsersModule,
  ],
  controllers: [MatchingController],
  providers: [MatchingService],
  exports: [MatchingService],
})
export class MatchingModule {}

