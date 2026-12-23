import { OG_DEFAULT, OG_SIZE, renderOg } from '@/lib/og';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Harshendu Giri, Full Stack Developer';

export default async function Image() {
  return renderOg(OG_DEFAULT.title, OG_DEFAULT.subtitle);
}
