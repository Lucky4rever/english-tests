import * as cookie from 'cookie';

const SCORE_KEY = 'et_last_score';

export type LastScore = {
  score: number;
  right: number;
  total: number;
  date: string; // ISO
};

export function getLastScore(request: Request): LastScore | null {
  const raw = request.headers.get('cookie') ?? '';
  const parsed = cookie.parse(raw);
  const val = parsed[SCORE_KEY];
  if (!val) return null;
  try {
    return JSON.parse(decodeURIComponent(val)) as LastScore;
  } catch {
    return null;
  }
}

export function serializeScoreCookie(data: LastScore): string {
  return cookie.serialize(SCORE_KEY, encodeURIComponent(JSON.stringify(data)), {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 150, // 150 days
    path: '/',
  });
}

export function getLastScoreBrowser(): LastScore | null {
  if (typeof document === 'undefined') return null;
  const v = cookie.parse(document.cookie)[SCORE_KEY];
  if (!v) return null;
  try {
    return JSON.parse(decodeURIComponent(v));
  } catch {
    return null;
  }
}