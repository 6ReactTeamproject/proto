import { Controller, Get, Post, Param } from '@nestjs/common';
import { TrendsService } from './trends.service';

@Controller('trends')
export class TrendsController {
  constructor(private readonly trendsService: TrendsService) {}

  @Get()
  findAll() {
    return this.trendsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.trendsService.findOne(+id);
  }

  @Get('tech/:techName')
  findByTechName(@Param('techName') techName: string) {
    return this.trendsService.findByTechName(techName);
  }

  @Post('sync/typescript')
  async syncTypeScript() {
    return this.trendsService.syncTypeScriptRelease();
  }
}

