import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { UserTechStack } from './user-tech-stack.entity';
import { Application } from '../../applications/entities/application.entity';
import { Invitation } from '../../invitations/entities/invitation.entity';
import { ProjectMember } from '../../projects/entities/project-member.entity';

export enum UserRole {
  DEVELOPER = 'DEVELOPER',
  DESIGNER = 'DESIGNER',
  PLANNER = 'PLANNER',
}

export enum PrimaryLanguage {
  KO = 'ko',
  EN = 'en',
  JA = 'ja',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  passwordHash: string;

  @Column()
  nickname: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.DEVELOPER,
  })
  role: UserRole;

  @Column({
    type: 'enum',
    enum: PrimaryLanguage,
    default: PrimaryLanguage.KO,
  })
  primaryLanguage: PrimaryLanguage;

  @Column({ type: 'text', nullable: true })
  intro: string;

  @Column({ nullable: true })
  githubUsername: string;

  @Column({ nullable: true })
  githubAccessToken: string;

  @Column({ type: 'timestamp', nullable: true })
  githubLastFetchedAt: Date;

  @Column({ type: 'float', nullable: true })
  githubCachedScore: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => UserTechStack, (techStack) => techStack.user)
  techStacks: UserTechStack[];

  @OneToMany(() => Application, (application) => application.user)
  applications: Application[];

  @OneToMany(() => Invitation, (invitation) => invitation.targetUser)
  receivedInvitations: Invitation[];

  @OneToMany(() => Invitation, (invitation) => invitation.inviter)
  sentInvitations: Invitation[];

  @OneToMany(() => ProjectMember, (member) => member.user)
  projectMemberships: ProjectMember[];
}

