import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Application, ApplicationStatus } from './entities/application.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { EmailService } from '../email/email.service';
import { NotificationType } from '../notifications/entities/notification.entity';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application)
    private applicationsRepository: Repository<Application>,
    private notificationsService: NotificationsService,
    private emailService: EmailService,
  ) {}

  async create(applicationData: Partial<Application>, userId: number) {
    const application = this.applicationsRepository.create({
      ...applicationData,
      userId,
      status: ApplicationStatus.PENDING,
    });
    const saved = await this.applicationsRepository.save(application);

    // 알림 및 이메일 발송
    const applicationWithRelations = await this.applicationsRepository
      .createQueryBuilder('application')
      .leftJoinAndSelect('application.project', 'project')
      .leftJoinAndSelect('project.creator', 'creator')
      .where('application.id = :id', { id: saved.id })
      .getOne();

    if (applicationWithRelations && applicationWithRelations.project) {
      await this.notificationsService.create({
        userId: applicationWithRelations.project.createdByUserId,
        type: NotificationType.APPLICATION_RECEIVED,
        message: `새로운 지원이 접수되었습니다.`,
        relatedId: saved.id,
      });

      await this.emailService.sendApplicationReceivedEmail(
        applicationWithRelations.project.creator?.email || '',
        applicationWithRelations.project.title,
      );
    }

    return saved;
  }

  async findAll() {
    return this.applicationsRepository.find({
      relations: ['user', 'project'],
    });
  }

  async findByProject(projectId: number) {
    return this.applicationsRepository.find({
      where: { projectId },
      relations: ['user'],
    });
  }

  async findByUser(userId: number) {
    return this.applicationsRepository.find({
      where: { userId },
      relations: ['project'],
    });
  }

  async updateStatus(
    id: number,
    status: ApplicationStatus,
    userId: number,
  ) {
    const application = await this.applicationsRepository.findOne({
      where: { id },
      relations: ['user', 'project'],
    });

    if (!application) {
      throw new Error('Application not found');
    }

    application.status = status;
    const saved = await this.applicationsRepository.save(application);

    // 알림 및 이메일 발송
    if (application.user) {
      await this.notificationsService.create({
        userId: application.userId,
        type: NotificationType.APPLICATION_STATUS_CHANGED,
        message: `지원 상태가 ${status}로 변경되었습니다.`,
        relatedId: saved.id,
      });

      if (application.project && application.user.email) {
        await this.emailService.sendApplicationStatusEmail(
          application.user.email,
          application.project.title,
          status,
        );
      }
    }

    return saved;
  }
}

