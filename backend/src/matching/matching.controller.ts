import { Controller, Get, Param, UseGuards, Request } from '@nestjs/common';
import { MatchingService } from './matching.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('matching')
export class MatchingController {
  constructor(private readonly matchingService: MatchingService) {}

  @UseGuards(JwtAuthGuard)
  @Get('projects/:projectId/recommended-users')
  async getRecommendedUsersForProject(@Param('projectId') projectId: string) {
    return this.matchingService.getRecommendedUsersForProject(+projectId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('users/:userId/recommended-projects')
  async getRecommendedProjectsForUser(@Param('userId') userId: string) {
    return this.matchingService.getRecommendedProjectsForUser(+userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my-recommended-projects')
  async getMyRecommendedProjects(@Request() req) {
    return this.matchingService.getRecommendedProjectsForUser(req.user.id);
  }
}

