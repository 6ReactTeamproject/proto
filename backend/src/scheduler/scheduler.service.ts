import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';

@Injectable()
export class SchedulerService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async resetGithubCache() {
    console.log('Resetting GitHub cache at midnight...');
    // GitHub 캐시 초기화 로직
    await this.usersRepository.update(
      {},
      {
        githubLastFetchedAt: null,
        githubCachedScore: null,
      },
    );
    console.log('GitHub cache reset completed.');
  }
}

