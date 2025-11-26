import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { GitHubProfile } from './types/github-profile.interface';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (user && (await bcrypt.compare(password, user.passwordHash))) {
      const { passwordHash, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: User) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      refresh_token: this.generateRefreshToken(user.id),
      user: {
        id: user.id,
        email: user.email,
        nickname: user.nickname,
        role: user.role,
        primaryLanguage: user.primaryLanguage,
      },
    };
  }

  async register(email: string, password: string, nickname: string) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.usersService.create({
      email,
      passwordHash: hashedPassword,
      nickname,
    });
    return this.login(user);
  }

  generateRefreshToken(userId: number): string {
    const payload = { sub: userId, type: 'refresh' };
    return this.jwtService.sign(payload, {
      secret: this.configService.get<string>('JWT_REFRESH_SECRET') || 'refresh-secret',
      expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') || '7d',
    });
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET') || 'refresh-secret',
      });
      if (payload.type !== 'refresh') {
        throw new UnauthorizedException('Invalid token type');
      }
      const user = await this.usersService.findOne(payload.sub);
      if (!user) {
        throw new UnauthorizedException('User not found');
      }
      return this.login(user);
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async validateGithubUser(profile: GitHubProfile) {
    let user = await this.usersService.findByGithubUsername(profile.username);
    if (!user) {
      user = await this.usersService.create({
        email: profile.emails?.[0]?.value || `${profile.username}@github.local`,
        passwordHash: await bcrypt.hash(Math.random().toString(36), 10),
        nickname: profile.displayName || profile.username,
        githubUsername: profile.username,
      });
    } else {
      user.githubUsername = profile.username;
      await this.usersService.update(user.id, { githubUsername: profile.username });
    }
    return user;
  }

  async validateGoogleUser(profile: any) {
    const email = profile.emails?.[0]?.value;
    if (!email) {
      throw new Error('Google profile does not contain email');
    }
    
    let user = await this.usersService.findByEmail(email);
    if (!user) {
      user = await this.usersService.create({
        email,
        passwordHash: await bcrypt.hash(Math.random().toString(36), 10),
        nickname: profile.displayName || profile.name?.givenName || 'Google User',
      });
    }
    return user;
  }
}

