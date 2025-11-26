import { GetServerSideProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function Admin() {
  const [stats, setStats] = useState({
    userCount: 0,
    projectCount: 0,
    activeProjectCount: 0,
  });
  const [users, setUsers] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    api.get('/users')
      .then((res) => {
        setUsers(res.data);
        setStats((prev) => ({ ...prev, userCount: res.data.length }));
      })
      .catch(() => {});

    api.get('/projects')
      .then((res) => {
        setProjects(res.data);
        setStats((prev) => ({
          ...prev,
          projectCount: res.data.length,
          activeProjectCount: res.data.filter((p: any) => p.status === 'IN_PROGRESS').length,
        }));
      })
      .catch(() => {});
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">관리자 페이지</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-2">사용자 수</h2>
          <p className="text-3xl font-bold">{stats.userCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-2">프로젝트 수</h2>
          <p className="text-3xl font-bold">{stats.projectCount}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-2">활성 프로젝트</h2>
          <p className="text-3xl font-bold">{stats.activeProjectCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">사용자 목록</h2>
          <div className="space-y-2">
            {users.slice(0, 10).map((user) => (
              <div key={user.id} className="border-b pb-2">
                <p className="font-semibold">{user.nickname}</p>
                <p className="text-sm text-gray-600">{user.email}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">프로젝트 목록</h2>
          <div className="space-y-2">
            {projects.slice(0, 10).map((project) => (
              <div key={project.id} className="border-b pb-2">
                <p className="font-semibold">{project.title}</p>
                <p className="text-sm text-gray-600">{project.status}</p>
              </div>
            ))}
          </div>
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

