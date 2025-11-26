import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('tech_releases')
export class TechRelease {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  techName: string;

  @Column()
  version: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'text', nullable: true })
  releaseNotes: string;

  @Column({ type: 'date', nullable: true })
  releaseDate: Date;

  @Column({ type: 'text', nullable: true })
  documentationUrl: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

