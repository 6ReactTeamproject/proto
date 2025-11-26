import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { EvaluationsService } from './evaluations.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('evaluations')
export class EvaluationsController {
  constructor(private readonly evaluationsService: EvaluationsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Request() req, @Body() evaluationData: any) {
    return this.evaluationsService.create({
      ...evaluationData,
      evaluatorUserId: req.user.id,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Get('user/:userId/average')
  getAverageScore(@Param('userId') userId: string) {
    return this.evaluationsService.getAverageScore(+userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('user/:userId')
  findByTargetUser(@Param('userId') userId: string) {
    return this.evaluationsService.findByTargetUser(+userId);
  }
}

