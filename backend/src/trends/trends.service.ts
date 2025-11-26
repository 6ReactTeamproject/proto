import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TechRelease } from './entities/tech-release.entity';
import axios from 'axios';

@Injectable()
export class TrendsService {
  constructor(
    @InjectRepository(TechRelease)
    private techReleaseRepository: Repository<TechRelease>,
  ) {}

  async findAll() {
    return this.techReleaseRepository.find({
      order: { releaseDate: 'DESC' },
    });
  }

  async findOne(id: number) {
    return this.techReleaseRepository.findOne({ where: { id } });
  }

  async findByTechName(techName: string) {
    return this.techReleaseRepository.find({
      where: { techName },
      order: { releaseDate: 'DESC' },
    });
  }

  async fetchTypeScriptLatestRelease() {
    try {
      // GitHub API에서 TypeScript 최신 릴리즈 정보 가져오기
      const response = await axios.get(
        'https://api.github.com/repos/microsoft/TypeScript/releases/latest',
      );
      
      const release = response.data;
      const version = release.tag_name.replace('v', '');
      
      // 이미 존재하는지 확인
      const existing = await this.techReleaseRepository.findOne({
        where: { techName: 'TypeScript', version },
      });

      if (!existing) {
        const techRelease = this.techReleaseRepository.create({
          techName: 'TypeScript',
          version,
          description: release.body?.substring(0, 500) || release.name || '',
          releaseNotes: release.body || '',
          releaseDate: new Date(release.published_at),
          documentationUrl: `https://www.typescriptlang.org/docs/handbook/release-notes/typescript-${version.replace(/\./g, '-')}.html`,
        });
        return this.techReleaseRepository.save(techRelease);
      }

      return existing;
    } catch (error) {
      console.error('Failed to fetch TypeScript release:', error);
      // 실패 시 기본 데이터 반환
      return this.techReleaseRepository.findOne({
        where: { techName: 'TypeScript' },
        order: { releaseDate: 'DESC' },
      });
    }
  }

  async syncTypeScriptRelease() {
    return this.fetchTypeScriptLatestRelease();
  }
}

