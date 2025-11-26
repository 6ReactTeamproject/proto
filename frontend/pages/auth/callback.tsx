import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { setAuthToken } from '@/lib/auth';

export default function AuthCallback() {
  const router = useRouter();
  const { token } = router.query;

  useEffect(() => {
    if (token && typeof token === 'string') {
      // GitHub OAuth에서 받은 토큰 저장
      setAuthToken(token, '');
      router.push('/');
    }
  }, [token]);

  return <div>로그인 중...</div>;
}

