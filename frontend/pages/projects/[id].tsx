import { GetServerSideProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';

export default function ProjectDetail() {
  const { t } = useTranslation('common');
  const router = useRouter();
  const { id } = router.query;
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      api.get(`/projects/${id}`)
        .then((res) => {
          setProject(res.data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id]);

  const handleApply = async () => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    try {
      await api.post('/applications', {
        projectId: id,
        message: '프로젝트에 지원합니다.',
      });
      alert('지원이 완료되었습니다.');
    } catch (err) {
      alert('지원에 실패했습니다.');
    }
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  if (!project) {
    return <div className="container mx-auto px-4 py-8">Project not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
        <p className="text-gray-600 mb-4">{project.summary}</p>
        <div className="mb-4">
          <h2 className="font-semibold mb-2">설명</h2>
          <div className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded-md">
            {project.description}
          </div>
        </div>
        <div className="flex flex-wrap gap-4 mb-4">
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded">
            상태: {project.status}
          </span>
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded">
            난이도: {project.difficulty}
          </span>
        </div>
        {isAuthenticated() && (
          <div className="flex gap-4">
            <button
              onClick={handleApply}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {t('project.apply')}
            </button>
            <Link
              href={`/projects/${id}/manage`}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              관리
            </Link>
            <Link
              href={`/chat/${id}`}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              채팅
            </Link>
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

