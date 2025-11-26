import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApplicationsService } from './applications.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApplicationStatus } from './entities/application.entity';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Request() req, @Body() applicationData: any) {
    return this.applicationsService.create(applicationData, req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Request() req) {
    return this.applicationsService.findByUser(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('project/:projectId')
  findByProject(@Param('projectId') projectId: string) {
    return this.applicationsService.findByProject(+projectId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: ApplicationStatus,
    @Request() req,
  ) {
    return this.applicationsService.updateStatus(+id, status, req.user.id);
  }
}

