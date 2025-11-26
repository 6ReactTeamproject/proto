import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectEvaluation } from './entities/project-evaluation.entity';

@Injectable()
export class EvaluationsService {
  constructor(
    @InjectRepository(ProjectEvaluation)
    private evaluationsRepository: Repository<ProjectEvaluation>,
  ) {}

  async create(evaluationData: Partial<ProjectEvaluation>) {
    const evaluation = this.evaluationsRepository.create(evaluationData);
    return this.evaluationsRepository.save(evaluation);
  }

  async findByTargetUser(targetUserId: number) {
    return this.evaluationsRepository.find({
      where: { targetUserId },
      relations: ['evaluator', 'project'],
    });
  }

  async getAverageScore(targetUserId: number) {
    const evaluations = await this.evaluationsRepository.find({
      where: { targetUserId },
    });

    if (evaluations.length === 0) {
      return {
        sincerityScore: 0,
        communicationScore: 0,
        contributionScore: 0,
        overallScore: 0,
        count: 0,
      };
    }

    const sincerityAvg =
      evaluations.reduce((sum, e) => sum + e.sincerityScore, 0) /
      evaluations.length;
    const communicationAvg =
      evaluations.reduce((sum, e) => sum + e.communicationScore, 0) /
      evaluations.length;
    const contributionAvg =
      evaluations.reduce((sum, e) => sum + e.contributionScore, 0) /
      evaluations.length;
    const overallScore = (sincerityAvg + communicationAvg + contributionAvg) / 3;

    return {
      sincerityScore: Math.round(sincerityAvg * 10) / 10,
      communicationScore: Math.round(communicationAvg * 10) / 10,
      contributionScore: Math.round(contributionAvg * 10) / 10,
      overallScore: Math.round(overallScore * 10) / 10,
      count: evaluations.length,
    };
  }
}

