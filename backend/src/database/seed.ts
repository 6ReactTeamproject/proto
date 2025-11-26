import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole, PrimaryLanguage } from '../users/entities/user.entity';
import { UserTechStack } from '../users/entities/user-tech-stack.entity';
import { Project, ProjectStatus, OnlineType } from '../projects/entities/project.entity';
import { ProjectPosition } from '../projects/entities/project-position.entity';
import { ProjectRequiredStack } from '../projects/entities/project-required-stack.entity';
import { Application, ApplicationStatus } from '../applications/entities/application.entity';
import { Invitation, InvitationStatus } from '../invitations/entities/invitation.entity';
import { ProjectMember } from '../projects/entities/project-member.entity';
import { ChatRoom } from '../chat/entities/chat-room.entity';
import { ChatMessage } from '../chat/entities/chat-message.entity';
import { ProjectEvaluation } from '../evaluations/entities/project-evaluation.entity';
import { Post } from '../community/entities/post.entity';

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT) || 5432,
  username: process.env.DATABASE_USER || 'syncup',
  password: process.env.DATABASE_PASSWORD || 'syncup123',
  database: process.env.DATABASE_NAME || 'syncup_db',
  entities: ['src/**/*.entity.ts'],
  synchronize: true, // 시드 실행 시 테이블 자동 생성
});

async function seed() {
  await dataSource.initialize();

  const userRepository = dataSource.getRepository(User);
  const techStackRepository = dataSource.getRepository(UserTechStack);
  const projectRepository = dataSource.getRepository(Project);
  const positionRepository = dataSource.getRepository(ProjectPosition);
  const requiredStackRepository = dataSource.getRepository(ProjectRequiredStack);
  const applicationRepository = dataSource.getRepository(Application);
  const invitationRepository = dataSource.getRepository(Invitation);
  const memberRepository = dataSource.getRepository(ProjectMember);
  const chatRoomRepository = dataSource.getRepository(ChatRoom);
  const chatMessageRepository = dataSource.getRepository(ChatMessage);
  const evaluationRepository = dataSource.getRepository(ProjectEvaluation);
  const postRepository = dataSource.getRepository(Post);

  // 기존 데이터 삭제 (테이블이 존재하는 경우에만)
  try {
    const chatMessages = await chatMessageRepository.find();
    if (chatMessages.length > 0) {
      await chatMessageRepository.remove(chatMessages);
    }
  } catch (e) {
    // 테이블이 없으면 무시
  }
  try {
    const chatRooms = await chatRoomRepository.find();
    if (chatRooms.length > 0) {
      await chatRoomRepository.remove(chatRooms);
    }
  } catch (e) {}
  try {
    const evaluations = await evaluationRepository.find();
    if (evaluations.length > 0) {
      await evaluationRepository.remove(evaluations);
    }
  } catch (e) {}
  try {
    const applications = await applicationRepository.find();
    if (applications.length > 0) {
      await applicationRepository.remove(applications);
    }
  } catch (e) {}
  try {
    const invitations = await invitationRepository.find();
    if (invitations.length > 0) {
      await invitationRepository.remove(invitations);
    }
  } catch (e) {}
  try {
    const members = await memberRepository.find();
    if (members.length > 0) {
      await memberRepository.remove(members);
    }
  } catch (e) {}
  try {
    const posts = await postRepository.find();
    if (posts.length > 0) {
      await postRepository.remove(posts);
    }
  } catch (e) {}
  try {
    const requiredStacks = await requiredStackRepository.find();
    if (requiredStacks.length > 0) {
      await requiredStackRepository.remove(requiredStacks);
    }
  } catch (e) {}
  try {
    const positions = await positionRepository.find();
    if (positions.length > 0) {
      await positionRepository.remove(positions);
    }
  } catch (e) {}
  try {
    const projects = await projectRepository.find();
    if (projects.length > 0) {
      await projectRepository.remove(projects);
    }
  } catch (e) {}
  try {
    const techStacks = await techStackRepository.find();
    if (techStacks.length > 0) {
      await techStackRepository.remove(techStacks);
    }
  } catch (e) {}
  try {
    const users = await userRepository.find();
    if (users.length > 0) {
      await userRepository.remove(users);
    }
  } catch (e) {}

  console.log('Creating users...');

  // 개발자 3명
  const dev1 = userRepository.create({
    email: 'dev1@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: '개발자1',
    role: UserRole.DEVELOPER,
    primaryLanguage: PrimaryLanguage.KO,
    intro: '풀스택 개발자입니다.',
    githubUsername: 'dev1',
  });
  await userRepository.save(dev1);

  const dev2 = userRepository.create({
    email: 'dev2@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: 'Developer2',
    role: UserRole.DEVELOPER,
    primaryLanguage: PrimaryLanguage.EN,
    intro: 'Backend developer',
    githubUsername: 'dev2',
  });
  await userRepository.save(dev2);

  const dev3 = userRepository.create({
    email: 'dev3@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: '開発者3',
    role: UserRole.DEVELOPER,
    primaryLanguage: PrimaryLanguage.JA,
    intro: 'フロントエンド開発者',
    githubUsername: 'dev3',
  });
  await userRepository.save(dev3);

  // 디자이너 3명
  const designer1 = userRepository.create({
    email: 'designer1@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: '디자이너1',
    role: UserRole.DESIGNER,
    primaryLanguage: PrimaryLanguage.KO,
    intro: 'UI/UX 디자이너입니다.',
  });
  await userRepository.save(designer1);

  const designer2 = userRepository.create({
    email: 'designer2@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: 'Designer2',
    role: UserRole.DESIGNER,
    primaryLanguage: PrimaryLanguage.EN,
    intro: 'UI/UX Designer',
  });
  await userRepository.save(designer2);

  const designer3 = userRepository.create({
    email: 'designer3@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: 'デザイナー3',
    role: UserRole.DESIGNER,
    primaryLanguage: PrimaryLanguage.JA,
    intro: 'UI/UXデザイナー',
  });
  await userRepository.save(designer3);

  // 기획자 3명
  const planner1 = userRepository.create({
    email: 'planner1@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: '기획자1',
    role: UserRole.PLANNER,
    primaryLanguage: PrimaryLanguage.KO,
    intro: '프로젝트 기획자입니다.',
  });
  await userRepository.save(planner1);

  const planner2 = userRepository.create({
    email: 'planner2@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: 'Planner2',
    role: UserRole.PLANNER,
    primaryLanguage: PrimaryLanguage.EN,
    intro: 'Project Planner',
  });
  await userRepository.save(planner2);

  const planner3 = userRepository.create({
    email: 'planner3@example.com',
    passwordHash: await bcrypt.hash('password123', 10),
    nickname: 'プランナー3',
    role: UserRole.PLANNER,
    primaryLanguage: PrimaryLanguage.JA,
    intro: 'プロジェクトプランナー',
  });
  await userRepository.save(planner3);

  // 기술 스택 추가
  await techStackRepository.save([
    { userId: dev1.id, techName: 'TypeScript', level: 3, category: 'Language' },
    { userId: dev1.id, techName: 'React', level: 3, category: 'Frontend' },
    { userId: dev1.id, techName: 'Node.js', level: 3, category: 'Backend' },
    { userId: dev2.id, techName: 'Python', level: 3, category: 'Language' },
    { userId: dev2.id, techName: 'Django', level: 2, category: 'Backend' },
    { userId: dev3.id, techName: 'JavaScript', level: 2, category: 'Language' },
    { userId: dev3.id, techName: 'Vue.js', level: 2, category: 'Frontend' },
  ]);

  console.log('Creating projects...');

  // 프로젝트 1: 모집 중 (상세한 설명)
  const project1 = projectRepository.create({
    title: '웹 애플리케이션 개발 프로젝트',
    summary: 'Next.js와 NestJS를 활용한 풀스택 웹 애플리케이션 개발',
    description: `이 프로젝트는 최신 웹 기술 스택을 활용하여 확장 가능하고 유지보수가 용이한 풀스택 웹 애플리케이션을 개발하는 것을 목표로 합니다.

**주요 기술 스택:**
- 프론트엔드: Next.js 14, React, TypeScript, Tailwind CSS
- 백엔드: NestJS, TypeScript, PostgreSQL
- 인프라: Docker, Docker Compose

**프로젝트 목표:**
1. 사용자 인증 및 권한 관리 시스템 구현
2. 실시간 채팅 기능 (WebSocket 기반)
3. 프로젝트 매칭 알고리즘 개발
4. 다국어 지원 (한국어, 영어, 일본어)
5. GitHub OAuth 및 Google OAuth 연동

**기대 효과:**
- 모던 웹 개발 기술 스택에 대한 실전 경험
- 풀스택 개발 역량 강화
- 협업 프로젝트 경험
- 포트폴리오 구축

**참여 조건:**
- TypeScript 기반 개발 경험
- React 또는 Next.js 경험
- 협업 및 커뮤니케이션 능력

**프로젝트 기간:** 2024년 1월 ~ 3월 (3개월)
**협업 방식:** 온라인 (주 1회 온라인 미팅)`,
    status: ProjectStatus.RECRUITING,
    difficulty: 3,
    durationStart: new Date('2024-01-01'),
    durationEnd: new Date('2024-03-31'),
    onlineType: OnlineType.ONLINE,
    createdByUserId: planner1.id,
  });
  await projectRepository.save(project1);

  await positionRepository.save([
    { projectId: project1.id, roleType: 'DEVELOPER', requiredCount: 2, description: '프론트엔드 개발자' },
    { projectId: project1.id, roleType: 'DEVELOPER', requiredCount: 1, description: '백엔드 개발자' },
  ]);

  await requiredStackRepository.save([
    { projectId: project1.id, techName: 'TypeScript', requiredLevel: 2 },
    { projectId: project1.id, techName: 'React', requiredLevel: 2 },
    { projectId: project1.id, techName: 'Node.js', requiredLevel: 2 },
  ]);

  // 프로젝트 2: 진행 중
  const project2 = projectRepository.create({
    title: '모바일 앱 개발 프로젝트',
    summary: 'React Native를 활용한 크로스 플랫폼 앱 개발',
    description: 'iOS와 Android를 동시에 지원하는 앱을 개발합니다.',
    status: ProjectStatus.IN_PROGRESS,
    difficulty: 4,
    durationStart: new Date('2024-01-15'),
    durationEnd: new Date('2024-04-30'),
    onlineType: OnlineType.HYBRID,
    createdByUserId: planner2.id,
  });
  await projectRepository.save(project2);

  await memberRepository.save([
    { projectId: project2.id, userId: dev1.id, roleType: 'DEVELOPER', joinedAt: new Date() },
    { projectId: project2.id, userId: designer1.id, roleType: 'DESIGNER', joinedAt: new Date() },
  ]);

  // 프로젝트 3: 완료
  const project3 = projectRepository.create({
    title: 'E-commerce 플랫폼',
    summary: '온라인 쇼핑몰 플랫폼 개발',
    description: '완료된 프로젝트입니다.',
    status: ProjectStatus.DONE,
    difficulty: 5,
    durationStart: new Date('2023-06-01'),
    durationEnd: new Date('2023-12-31'),
    onlineType: OnlineType.ONLINE,
    createdByUserId: planner1.id,
  });
  await projectRepository.save(project3);

  await memberRepository.save([
    { projectId: project3.id, userId: dev1.id, roleType: 'DEVELOPER', joinedAt: new Date('2023-06-01') },
    { projectId: project3.id, userId: dev2.id, roleType: 'DEVELOPER', joinedAt: new Date('2023-06-01') },
    { projectId: project3.id, userId: designer1.id, roleType: 'DESIGNER', joinedAt: new Date('2023-06-01') },
  ]);

  // 프로젝트 4: 모집 중 + 지원/초대 대기
  const project4 = projectRepository.create({
    title: 'AI 기반 추천 시스템',
    summary: '머신러닝을 활용한 추천 시스템 개발',
    description: 'AI 기술을 활용한 프로젝트입니다.',
    status: ProjectStatus.RECRUITING,
    difficulty: 5,
    durationStart: new Date('2024-02-01'),
    durationEnd: new Date('2024-05-31'),
    onlineType: OnlineType.ONLINE,
    createdByUserId: planner1.id,
  });
  await projectRepository.save(project4);

  await applicationRepository.save({
    projectId: project4.id,
    userId: dev2.id,
    message: 'AI 프로젝트에 관심이 많습니다.',
    status: ApplicationStatus.PENDING,
  });

  await invitationRepository.save({
    projectId: project4.id,
    targetUserId: dev3.id,
    inviterUserId: planner1.id,
    message: '함께 프로젝트를 진행하고 싶습니다.',
    status: InvitationStatus.PENDING,
  });

  // 프로젝트 5: 팀 구성 완료 + 채팅 메시지
  const project5 = projectRepository.create({
    title: '블록체인 기반 서비스',
    summary: '블록체인 기술을 활용한 서비스 개발',
    description: '블록체인 프로젝트입니다.',
    status: ProjectStatus.IN_PROGRESS,
    difficulty: 5,
    durationStart: new Date('2024-01-20'),
    durationEnd: new Date('2024-06-30'),
    onlineType: OnlineType.ONLINE,
    createdByUserId: planner2.id,
  });
  await projectRepository.save(project5);

  await memberRepository.save([
    { projectId: project5.id, userId: dev1.id, roleType: 'DEVELOPER', joinedAt: new Date() },
    { projectId: project5.id, userId: dev2.id, roleType: 'DEVELOPER', joinedAt: new Date() },
    { projectId: project5.id, userId: designer2.id, roleType: 'DESIGNER', joinedAt: new Date() },
  ]);

  const chatRoom = chatRoomRepository.create({ projectId: project5.id });
  await chatRoomRepository.save(chatRoom);

  await chatMessageRepository.save([
    {
      chatRoomId: chatRoom.id,
      senderUserId: dev1.id,
      content: '안녕하세요! 프로젝트 시작합니다.',
      originalLanguage: 'ko',
    },
    {
      chatRoomId: chatRoom.id,
      senderUserId: dev2.id,
      content: 'Hello! Nice to work with you.',
      originalLanguage: 'en',
    },
    {
      chatRoomId: chatRoom.id,
      senderUserId: designer2.id,
      content: 'Looking forward to this project!',
      originalLanguage: 'en',
    },
  ]);

  // 평가 데이터
  await evaluationRepository.save([
    {
      projectId: project3.id,
      evaluatorUserId: dev1.id,
      targetUserId: dev2.id,
      sincerityScore: 5,
      communicationScore: 4,
      contributionScore: 5,
    },
    {
      projectId: project3.id,
      evaluatorUserId: dev2.id,
      targetUserId: dev1.id,
      sincerityScore: 5,
      communicationScore: 5,
      contributionScore: 4,
    },
    {
      projectId: project3.id,
      evaluatorUserId: dev1.id,
      targetUserId: designer1.id,
      sincerityScore: 4,
      communicationScore: 5,
      contributionScore: 4,
    },
  ]);

  // 커뮤니티 게시글
  await postRepository.save([
    {
      title: '프로젝트 후기: E-commerce 플랫폼 개발',
      content: '이번 프로젝트를 통해 많은 것을 배웠습니다.',
      authorId: dev1.id,
      projectId: project3.id,
    },
    {
      title: '협업 경험 공유',
      content: '좋은 팀원들과 함께 작업할 수 있어서 행복했습니다.',
      authorId: dev2.id,
      projectId: project3.id,
    },
  ]);

  console.log('Seed completed!');
  await dataSource.destroy();
}

seed().catch((error) => {
  console.error('Seed error:', error);
  process.exit(1);
});

