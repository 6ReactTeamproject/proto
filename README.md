# Sync-Up 웹 서비스

Next.js + NestJS + PostgreSQL + Docker Compose 기반의 프로젝트 매칭 플랫폼

## 기술 스택

### 프론트엔드
- Next.js 14
- TypeScript
- Tailwind CSS
- next-i18next (다국어 지원)

### 백엔드
- NestJS
- TypeScript
- TypeORM
- PostgreSQL
- Socket.IO (WebSocket)
- JWT 인증
- GitHub OAuth

## 실행 방법

### 1. 환경 변수 설정

백엔드 `.env` 파일 생성 (선택사항):
```env
DATABASE_HOST=db
DATABASE_PORT=5432
DATABASE_USER=syncup
DATABASE_PASSWORD=syncup123
DATABASE_NAME=syncup_db
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your-refresh-secret
JWT_REFRESH_EXPIRES_IN=7d
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-password
MAIL_FROM=your-email@gmail.com
```

### 2. Docker Compose로 실행

```bash
docker-compose up -d
```

### 3. 시드 데이터 생성

```bash
cd backend
npm install
npm run seed
```

### 4. 접속

- 프론트엔드: http://localhost:3000
- 백엔드 API: http://localhost:3001

## 주요 기능

1. **인증 시스템**
   - 이메일/비밀번호 로그인
   - GitHub OAuth 연동
   - JWT 기반 인증

2. **프로젝트 관리**
   - 프로젝트 생성/조회/수정
   - 지원/초대 시스템
   - 매칭 점수 계산

3. **실시간 채팅**
   - Socket.IO 기반 WebSocket
   - 프로젝트별 채팅방

4. **다국어 지원**
   - 한국어, 영어, 일본어

5. **알림 및 이메일**
   - 웹 알림
   - 이메일 발송 (SMTP)

6. **평가 시스템**
   - 프로젝트 종료 후 상호 평가
   - 평균 점수 계산

## API 엔드포인트

### 인증
- `POST /auth/register` - 회원가입
- `POST /auth/login` - 로그인
- `GET /auth/github` - GitHub OAuth 시작
- `GET /auth/profile` - 프로필 조회

### 프로젝트
- `GET /projects` - 프로젝트 목록
- `GET /projects/:id` - 프로젝트 상세
- `POST /projects` - 프로젝트 생성
- `POST /projects/:id/like` - 좋아요

### 지원/초대
- `POST /applications` - 지원하기
- `GET /applications` - 내 지원 목록
- `PATCH /applications/:id/status` - 지원 상태 변경
- `POST /invitations` - 초대하기
- `GET /invitations` - 내 초대 목록

### 채팅
- `GET /chat/rooms/:projectId` - 채팅방 조회
- `GET /chat/rooms/:projectId/messages` - 메시지 목록

### 매칭
- `GET /matching/projects/:projectId/recommended-users` - 추천 사용자
- `GET /matching/my-recommended-projects` - 추천 프로젝트

## 더미 계정

시드 스크립트 실행 후 다음 계정으로 로그인 가능:

- 개발자1: dev1@example.com / password123
- 개발자2: dev2@example.com / password123
- 디자이너1: designer1@example.com / password123
- 기획자1: planner1@example.com / password123

## 라이선스

MIT

