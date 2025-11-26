import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Project } from './project.entity';

@Entity('project_positions')
export class ProjectPosition {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  projectId: number;

  @Column()
  roleType: string;

  @Column({ type: 'int', default: 1 })
  requiredCount: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @ManyToOne(() => Project, (project) => project.positions, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'projectId' })
  project: Project;
}

