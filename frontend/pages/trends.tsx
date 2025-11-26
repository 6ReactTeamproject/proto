import { GetServerSideProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useTranslation } from 'next-i18next';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/lib/api';

interface TechRelease {
  id: number;
  techName: string;
  version: string;
  description: string;
  releaseNotes: string;
  releaseDate: string;
  documentationUrl: string;
}

export default function Trends() {
  const { t } = useTranslation('common');
  const [selectedTech, setSelectedTech] = useState('TypeScript');
  const [releases, setReleases] = useState<TechRelease[]>([]);
  const [selectedRelease, setSelectedRelease] = useState<TechRelease | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReleases();
  }, [selectedTech]);

  const loadReleases = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/trends/tech/${selectedTech}`);
      setReleases(response.data);
      if (response.data.length > 0) {
        setSelectedRelease(response.data[0]);
      }
    } catch (error) {
      // TypeScript 릴리즈 동기화 시도
      if (selectedTech === 'TypeScript') {
        try {
          await api.post('/trends/sync/typescript');
          const response = await api.get('/trends/tech/TypeScript');
          setReleases(response.data);
          if (response.data.length > 0) {
            setSelectedRelease(response.data[0]);
          }
        } catch (e) {
          console.error('Failed to sync TypeScript release:', e);
        }
      }
    }
    setLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{t('nav.trends')}</h1>
      
      <div className="mb-6">
        <select
          value={selectedTech}
          onChange={(e) => setSelectedTech(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md"
        >
          <option value="TypeScript">TypeScript</option>
          <option value="React">React</option>
          <option value="Next.js">Next.js</option>
          <option value="NestJS">NestJS</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-8">로딩 중...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <h2 className="text-xl font-semibold mb-4">릴리즈 목록</h2>
            <div className="space-y-2">
              {releases.map((release) => (
                <div
                  key={release.id}
                  onClick={() => setSelectedRelease(release)}
                  className={`bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow ${
                    selectedRelease?.id === release.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <h3 className="font-semibold">{release.techName} {release.version}</h3>
                  <p className="text-sm text-gray-500">
                    {new Date(release.releaseDate).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            {selectedRelease ? (
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      {selectedRelease.techName} {selectedRelease.version}
                    </h2>
                    <p className="text-gray-600">
                      릴리즈 날짜: {new Date(selectedRelease.releaseDate).toLocaleDateString()}
                    </p>
                  </div>
                  {selectedRelease.documentationUrl && (
                    <a
                      href={selectedRelease.documentationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      문서 보기
                    </a>
                  )}
                </div>
                <div className="prose max-w-none">
                  <h3 className="text-xl font-semibold mb-2">설명</h3>
                  <p className="text-gray-700 mb-4">{selectedRelease.description}</p>
                  {selectedRelease.releaseNotes && (
                    <>
                      <h3 className="text-xl font-semibold mb-2">릴리즈 노트</h3>
                      <div className="bg-gray-50 p-4 rounded-md">
                        <pre className="whitespace-pre-wrap text-sm text-gray-700">
                          {selectedRelease.releaseNotes}
                        </pre>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
                릴리즈 정보가 없습니다.
              </div>
            )}
          </div>
        </div>
      )}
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

