import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { Project } from './entities/project.entity';
import { ProjectPosition } from './entities/project-position.entity';
import { ProjectRequiredStack } from './entities/project-required-stack.entity';
import { ProjectLike } from './entities/project-like.entity';
import { ProjectMember } from './entities/project-member.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Project,
      ProjectPosition,
      ProjectRequiredStack,
      ProjectLike,
      ProjectMember,
    ]),
  ],
  controllers: [ProjectsController],
  providers: [ProjectsService],
  exports: [ProjectsService],
})
export class ProjectsModule {}

