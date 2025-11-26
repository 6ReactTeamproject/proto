import type { NextApiRequest, NextApiResponse } from 'next';

// 실제로는 외부 번역 API를 호출 (예: Google Translate, DeepL 등)
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { text, targetLanguage } = req.body;

  // 샘플 응답 (실제로는 번역 API 호출)
  const translatedText = `[${targetLanguage}] ${text}`;

  res.status(200).json({ translatedText });
}

