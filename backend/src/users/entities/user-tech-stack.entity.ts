import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('user_tech_stacks')
export class UserTechStack {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  techName: string;

  @Column({ type: 'int', default: 1 })
  level: number;

  @Column({ nullable: true })
  category: string;

  @ManyToOne(() => User, (user) => user.techStacks, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;
}

