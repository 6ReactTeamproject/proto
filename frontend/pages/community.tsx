import { GetServerSideProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { isAuthenticated } from '@/lib/auth';

export default function Community() {
  const { t } = useTranslation('common');
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    api.get('/community')
      .then((res) => setPosts(res.data))
      .catch(() => {});
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t('nav.community')}</h1>
        {isAuthenticated() && (
          <Link href="/community/new" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            글 작성
          </Link>
        )}
      </div>
      <div className="space-y-4">
        {posts.map((post) => (
          <Link key={post.id} href={`/community/${post.id}`}>
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-600 mb-2">{post.content.substring(0, 100)}...</p>
              <p className="text-sm text-gray-500">작성자: {post.author.nickname}</p>
            </div>
          </Link>
        ))}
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

