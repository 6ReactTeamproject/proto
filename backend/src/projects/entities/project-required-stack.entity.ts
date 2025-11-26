import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Project } from './project.entity';

@Entity('project_required_stacks')
export class ProjectRequiredStack {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  projectId: number;

  @Column()
  techName: string;

  @Column({ type: 'int', default: 1 })
  requiredLevel: number;

  @ManyToOne(() => Project, (project) => project.requiredStacks, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'projectId' })
  project: Project;
}

