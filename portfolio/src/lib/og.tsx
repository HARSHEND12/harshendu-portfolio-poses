import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const OG_SIZE = { width: 1200, height: 630 };

/** Social preview card: plum background, my avatar, big name. */
export async function renderOg(title: string, subtitle: string) {
  const file = await readFile(path.join(process.cwd(), 'public/avatar/og-avatar.png'));
  const avatar = `data:image/png;base64,${file.toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#4B2E6B', color: '#FBF8FD', position: 'relative' }}>
        <div style={{ position: 'absolute', right: -120, bottom: -160, width: 640, height: 640, borderRadius: 640, background: '#D9C9E3', display: 'flex' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 72px', width: 760 }}>
          <div style={{ fontSize: title.length > 18 ? 84 : 112, fontWeight: 800, lineHeight: 0.98, letterSpacing: -3, display: 'flex' }}>{title}</div>
          <div style={{ marginTop: 28, fontSize: 40, color: '#D9C9E3', display: 'flex' }}>{subtitle}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={avatar} width={275} height={620} alt="" style={{ position: 'absolute', right: 150, bottom: 0 }} />
      </div>
    ),
    OG_SIZE,
  );
}

export const OG_DEFAULT = { title: site.name, subtitle: site.role };
