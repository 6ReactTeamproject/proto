import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { ApplicationStatus } from '../applications/entities/application.entity';
import { InvitationStatus } from '../invitations/entities/invitation.entity';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('SMTP_HOST') || 'smtp.gmail.com',
      port: parseInt(this.configService.get<string>('SMTP_PORT') || '587'),
      secure: false,
      auth: {
        user: this.configService.get<string>('SMTP_USER'),
        pass: this.configService.get<string>('SMTP_PASS'),
      },
    });
  }

  async sendApplicationReceivedEmail(to: string, projectTitle: string) {
    const mailOptions = {
      from: this.configService.get<string>('MAIL_FROM'),
      to,
      subject: `[Sync-Up] 새로운 지원이 접수되었습니다`,
      html: `
        <h2>새로운 지원이 접수되었습니다</h2>
        <p>프로젝트 "${projectTitle}"에 새로운 지원이 접수되었습니다.</p>
        <p>지원 현황을 확인해주세요.</p>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error('Email send error:', error);
    }
  }

  async sendApplicationStatusEmail(
    to: string,
    projectTitle: string,
    status: ApplicationStatus,
  ) {
    const statusText =
      status === ApplicationStatus.ACCEPTED
        ? '수락'
        : status === ApplicationStatus.REJECTED
        ? '거절'
        : '대기중';

    const mailOptions = {
      from: this.configService.get<string>('MAIL_FROM'),
      to,
      subject: `[Sync-Up] 지원 상태 변경: ${statusText}`,
      html: `
        <h2>지원 상태가 변경되었습니다</h2>
        <p>프로젝트 "${projectTitle}"에 대한 지원이 <strong>${statusText}</strong>되었습니다.</p>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error('Email send error:', error);
    }
  }

  async sendInvitationEmail(to: string, projectTitle: string) {
    const mailOptions = {
      from: this.configService.get<string>('MAIL_FROM'),
      to,
      subject: `[Sync-Up] 새로운 프로젝트 초대`,
      html: `
        <h2>새로운 프로젝트 초대</h2>
        <p>프로젝트 "${projectTitle}"에 초대되었습니다.</p>
        <p>초대를 확인하고 응답해주세요.</p>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error('Email send error:', error);
    }
  }

  async sendInvitationStatusEmail(
    to: string,
    projectTitle: string,
    status: InvitationStatus,
  ) {
    const statusText =
      status === InvitationStatus.ACCEPTED
        ? '수락'
        : status === InvitationStatus.REJECTED
        ? '거절'
        : '대기중';

    const mailOptions = {
      from: this.configService.get<string>('MAIL_FROM'),
      to,
      subject: `[Sync-Up] 초대 응답: ${statusText}`,
      html: `
        <h2>초대 응답이 변경되었습니다</h2>
        <p>프로젝트 "${projectTitle}"에 대한 초대가 <strong>${statusText}</strong>되었습니다.</p>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error('Email send error:', error);
    }
  }
}

