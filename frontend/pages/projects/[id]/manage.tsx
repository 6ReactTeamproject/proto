import { GetServerSideProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';

export default function ProjectManage() {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { id } = router.query;
  const [applications, setApplications] = useState<any[]>([]);
  const [recommendedUsers, setRecommendedUsers] = useState<any[]>([]);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    if (id) {
      api.get(`/applications/project/${id}`)
        .then((res) => setApplications(res.data))
        .catch(() => {});
      api.get(`/matching/projects/${id}/recommended-users`)
        .then((res) => setRecommendedUsers(res.data))
        .catch(() => {});
    }
  }, [id]);

  const handleApplicationStatus = async (applicationId: number, status: string) => {
    try {
      await api.patch(`/applications/${applicationId}/status`, { status });
      router.reload();
    } catch (err) {
      alert('상태 변경에 실패했습니다.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">프로젝트 관리</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">지원자 목록</h2>
        <div className="bg-white rounded-lg shadow-md p-6">
          {applications.length === 0 ? (
            <p className="text-gray-500">지원자가 없습니다.</p>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="border-b pb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{app.user.nickname}</p>
                      <p className="text-gray-600">{app.message}</p>
                      <span className={`px-2 py-1 rounded text-sm ${
                        app.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' :
                        app.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    {app.status === 'PENDING' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApplicationStatus(app.id, 'ACCEPTED')}
                          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                        >
                          수락
                        </button>
                        <button
                          onClick={() => handleApplicationStatus(app.id, 'REJECTED')}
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

      <div>
        <h2 className="text-2xl font-semibold mb-4">추천 사용자</h2>
        <div className="bg-white rounded-lg shadow-md p-6">
          {recommendedUsers.length === 0 ? (
            <p className="text-gray-500">추천 사용자가 없습니다.</p>
          ) : (
            <div className="space-y-4">
              {recommendedUsers.slice(0, 10).map((item) => (
                <div key={item.user.id} className="border-b pb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{item.user.nickname}</p>
                      <p className="text-gray-600">{item.user.intro}</p>
                      <p className="text-sm text-blue-600">매칭 점수: {item.score}</p>
                    </div>
                    <button
                      onClick={async () => {
                        try {
                          await api.post('/invitations', {
                            projectId: id,
                            targetUserId: item.user.id,
                            message: '프로젝트에 초대합니다.',
                          });
                          alert('초대가 전송되었습니다.');
                        } catch (err) {
                          alert('초대에 실패했습니다.');
                        }
                      }}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      초대
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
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

