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
import { InvitationsService } from './invitations.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { InvitationStatus } from './entities/invitation.entity';

@Controller('invitations')
export class InvitationsController {
  constructor(private readonly invitationsService: InvitationsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Request() req, @Body() invitationData: any) {
    return this.invitationsService.create(invitationData, req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  findByUser(@Request() req) {
    return this.invitationsService.findByUser(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: InvitationStatus,
    @Request() req,
  ) {
    return this.invitationsService.updateStatus(+id, status, req.user.id);
  }
}

