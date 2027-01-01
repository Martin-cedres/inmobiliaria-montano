import { NextRequest, NextResponse } from 'next/server';
import sitemap from '@/app/sitemap';
import { SITE_BASE_URL } from '@/lib/constants/site-data';

interface IndexNowRequestBody {
  urls?: string[];
}

function normalizeToCanonical(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed.replace(/^https?:\/\/[^/]+/, SITE_BASE_URL);
  }
  const withSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${SITE_BASE_URL}${withSlash}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as IndexNowRequestBody;
    const indexNowKey = process.env.INDEXNOW_KEY || 'inmobiliariamontanoindexkey2026';
    const host = new URL(SITE_BASE_URL).host;
    const keyLocation = `${SITE_BASE_URL}/${indexNowKey}.txt`;

    let candidateUrls: string[];
    if (Array.isArray(body.urls) && body.urls.length > 0) {
      candidateUrls = body.urls.filter((u): u is string => typeof u === 'string');
    } else {
      const entries = await sitemap();
      candidateUrls = entries.map((entry) => entry.url);
    }

    const urlList = [...new Set(candidateUrls.map(normalizeToCanonical).filter((u): u is string => Boolean(u)))];
    if (urlList.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No se encontraron URLs válidas para enviar.' },
        { status: 400 }
      );
    }

    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host,
        key: indexNowKey,
        keyLocation,
        urlList,
      }),
    });

    const ok = res.status === 200 || res.status === 202;
    const details = ok ? undefined : await res.text().catch(() => '');

    return NextResponse.json(
      {
        success: ok,
        status: res.status,
        submittedCount: urlList.length,
        urls: urlList,
        ...(details ? { details } : {}),
      },
      { status: ok ? 200 : 502 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error interno al enviar a IndexNow';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
