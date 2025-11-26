import { GetServerSideProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';

export default function MyPage() {
  const { t } = useTranslation('common');
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [invitations, setInvitations] = useState<any[]>([]);
  const [averageScore, setAverageScore] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    api.get('/auth/profile')
      .then((res) => setUser(res.data))
      .catch(() => {});

    api.get('/applications')
      .then((res) => setApplications(res.data))
      .catch(() => {});

    api.get('/invitations')
      .then((res) => setInvitations(res.data))
      .catch(() => {});

    api.get('/users/1')
      .then((res) => {
        const userId = res.data.id;
        api.get(`/evaluations/user/${userId}/average`)
          .then((scoreRes) => setAverageScore(scoreRes.data))
          .catch(() => {});
      })
      .catch(() => {});
  }, []);

  const handleInvitationStatus = async (invitationId: number, status: string) => {
    try {
      await api.patch(`/invitations/${invitationId}/status`, { status });
      router.reload();
    } catch (err) {
      alert('상태 변경에 실패했습니다.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{t('mypage.profile')}</h1>

      {user && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">프로필 정보</h2>
          <p>닉네임: {user.nickname}</p>
          <p>이메일: {user.email}</p>
          <p>역할: {user.role}</p>
          {averageScore && (
            <div className="mt-4">
              <h3 className="font-semibold">{t('mypage.averageScore')}</h3>
              <p>성실도: {averageScore.sincerityScore}</p>
              <p>커뮤니케이션: {averageScore.communicationScore}</p>
              <p>기여도: {averageScore.contributionScore}</p>
              <p>종합: {averageScore.overallScore}</p>
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4">{t('mypage.applications')}</h2>
        {applications.length === 0 ? (
          <p className="text-gray-500">지원 내역이 없습니다.</p>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app.id} className="border-b pb-4">
                <p className="font-semibold">{app.project.title}</p>
                <span className={`px-2 py-1 rounded text-sm ${
                  app.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' :
                  app.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4">{t('mypage.invitations')}</h2>
        {invitations.length === 0 ? (
          <p className="text-gray-500">초대 내역이 없습니다.</p>
        ) : (
          <div className="space-y-4">
            {invitations.map((inv) => (
              <div key={inv.id} className="border-b pb-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{inv.project.title}</p>
                    <p className="text-gray-600">{inv.message}</p>
                    <span className={`px-2 py-1 rounded text-sm ${
                      inv.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' :
                      inv.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {inv.status}
                    </span>
                  </div>
                  {inv.status === 'PENDING' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleInvitationStatus(inv.id, 'ACCEPTED')}
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        수락
                      </button>
                      <button
                        onClick={() => handleInvitationStatus(inv.id, 'REJECTED')}
                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        거절
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale || 'ko', ['common'])),
    },
  };
};

