import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { ProjectPosition } from './project-position.entity';
import { ProjectRequiredStack } from './project-required-stack.entity';
import { ProjectLike } from './project-like.entity';
import { Application } from '../../applications/entities/application.entity';
import { Invitation } from '../../invitations/entities/invitation.entity';
import { ProjectMember } from './project-member.entity';
import { ChatRoom } from '../../chat/entities/chat-room.entity';

export enum ProjectStatus {
  RECRUITING = 'RECRUITING',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

export enum OnlineType {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  HYBRID = 'HYBRID',
}

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'text' })
  summary: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: ProjectStatus,
    default: ProjectStatus.RECRUITING,
  })
  status: ProjectStatus;

  @Column({ type: 'int', default: 1 })
  difficulty: number;

  @Column({ type: 'date', nullable: true })
  durationStart: Date;

  @Column({ type: 'date', nullable: true })
  durationEnd: Date;

  @Column({
    type: 'enum',
    enum: OnlineType,
    default: OnlineType.ONLINE,
  })
  onlineType: OnlineType;

  @Column()
  createdByUserId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'createdByUserId' })
  creator: User;

  @OneToMany(() => ProjectPosition, (position) => position.project)
  positions: ProjectPosition[];

  @OneToMany(() => ProjectRequiredStack, (stack) => stack.project)
  requiredStacks: ProjectRequiredStack[];

  @OneToMany(() => ProjectLike, (like) => like.project)
  likes: ProjectLike[];

  @OneToMany(() => Application, (application) => application.project)
  applications: Application[];

  @OneToMany(() => Invitation, (invitation) => invitation.project)
  invitations: Invitation[];

  @OneToMany(() => ProjectMember, (member) => member.project)
  members: ProjectMember[];

  @OneToMany(() => ChatRoom, (room) => room.project)
  chatRooms: ChatRoom[];
}

