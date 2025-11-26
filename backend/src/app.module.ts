import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProjectsModule } from './projects/projects.module';
import { ApplicationsModule } from './applications/applications.module';
import { InvitationsModule } from './invitations/invitations.module';
import { ChatModule } from './chat/chat.module';
import { MatchingModule } from './matching/matching.module';
import { EvaluationsModule } from './evaluations/evaluations.module';
import { CommunityModule } from './community/community.module';
import { NotificationsModule } from './notifications/notifications.module';
import { EmailModule } from './email/email.module';
import { TrendsModule } from './trends/trends.module';
import { User } from './users/entities/user.entity';
import { UserTechStack } from './users/entities/user-tech-stack.entity';
import { Project } from './projects/entities/project.entity';
import { ProjectPosition } from './projects/entities/project-position.entity';
import { ProjectRequiredStack } from './projects/entities/project-required-stack.entity';
import { ProjectLike } from './projects/entities/project-like.entity';
import { Application } from './applications/entities/application.entity';
import { Invitation } from './invitations/entities/invitation.entity';
import { ProjectMember } from './projects/entities/project-member.entity';
import { ChatRoom } from './chat/entities/chat-room.entity';
import { ChatMessage } from './chat/entities/chat-message.entity';
import { ProjectEvaluation } from './evaluations/entities/project-evaluation.entity';
import { Post } from './community/entities/post.entity';
import { Notification } from './notifications/entities/notification.entity';
import { TechRelease } from './trends/entities/tech-release.entity';
import { SchedulerModule } from './scheduler/scheduler.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST || 'localhost',
      port: parseInt(process.env.DATABASE_PORT) || 5432,
      username: process.env.DATABASE_USER || 'syncup',
      password: process.env.DATABASE_PASSWORD || 'syncup123',
      database: process.env.DATABASE_NAME || 'syncup_db',
      entities: [
        User,
        UserTechStack,
        Project,
        ProjectPosition,
        ProjectRequiredStack,
        ProjectLike,
        Application,
        Invitation,
        ProjectMember,
        ChatRoom,
        ChatMessage,
        ProjectEvaluation,
        Post,
        Notification,
        TechRelease,
      ],
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV === 'development',
    }),
    ScheduleModule.forRoot(),
    AuthModule,
    UsersModule,
    ProjectsModule,
    ApplicationsModule,
    InvitationsModule,
    ChatModule,
    MatchingModule,
    EvaluationsModule,
    CommunityModule,
    NotificationsModule,
    EmailModule,
    TrendsModule,
    SchedulerModule,
  ],
})
export class AppModule {}

