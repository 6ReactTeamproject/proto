import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrendsService } from './trends.service';
import { TrendsController } from './trends.controller';
import { TechRelease } from './entities/tech-release.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TechRelease])],
  controllers: [TrendsController],
  providers: [TrendsService],
  exports: [TrendsService],
})
export class TrendsModule {}

