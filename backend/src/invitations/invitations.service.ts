import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Invitation, InvitationStatus } from './entities/invitation.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { EmailService } from '../email/email.service';
import { NotificationType } from '../notifications/entities/notification.entity';

@Injectable()
export class InvitationsService {
  constructor(
    @InjectRepository(Invitation)
    private invitationsRepository: Repository<Invitation>,
    private notificationsService: NotificationsService,
    private emailService: EmailService,
  ) {}

  async create(invitationData: Partial<Invitation>, inviterUserId: number) {
    const invitation = this.invitationsRepository.create({
      ...invitationData,
      inviterUserId,
      status: InvitationStatus.PENDING,
    });
    const saved = await this.invitationsRepository.save(invitation);

    // 알림 및 이메일 발송
    const invitationWithRelations = await this.invitationsRepository.findOne({
      where: { id: saved.id },
      relations: ['targetUser', 'project'],
    });

    if (invitationWithRelations) {
      await this.notificationsService.create({
        userId: invitationWithRelations.targetUserId,
        type: NotificationType.INVITATION_RECEIVED,
        message: `새로운 초대가 도착했습니다.`,
        relatedId: saved.id,
      });

      await this.emailService.sendInvitationEmail(
        invitationWithRelations.targetUser.email,
        invitationWithRelations.project.title,
      );
    }

    return saved;
  }

  async findByUser(userId: number) {
    return this.invitationsRepository.find({
      where: { targetUserId: userId },
      relations: ['project', 'inviter'],
    });
  }

  async updateStatus(
    id: number,
    status: InvitationStatus,
    userId: number,
  ) {
    const invitation = await this.invitationsRepository.findOne({
      where: { id, targetUserId: userId },
      relations: ['project', 'inviter'],
    });

    if (!invitation) {
      throw new Error('Invitation not found');
    }

    invitation.status = status;
    const saved = await this.invitationsRepository.save(invitation);

    // 알림 및 이메일 발송
    if (invitation.inviter) {
      await this.notificationsService.create({
        userId: invitation.inviterUserId,
        type: NotificationType.INVITATION_STATUS_CHANGED,
        message: `초대 상태가 ${status}로 변경되었습니다.`,
        relatedId: saved.id,
      });

      if (invitation.project && invitation.inviter.email) {
        await this.emailService.sendInvitationStatusEmail(
          invitation.inviter.email,
          invitation.project.title,
          status,
        );
      }
    }

    return saved;
  }
}

