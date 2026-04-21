import { T, type ItemType } from '../design/tokens';

interface AbstractBandProps {
  type: ItemType;
  height?: number;
  width?: number;
}

export function AbstractBand({ type, height = 140, width = 353 }: AbstractBandProps) {
  const c = T.types[type] ?? T.types.link;
  const s = c.stroke;
  const w = width;
  const h = height;
  const shapeMap: Record<ItemType, string> = {
    article: `<circle cx="${w * 0.82}" cy="${h * 0.35}" r="${h * 0.58}" fill="${s}" opacity="0.07"/>
      <circle cx="${w * 0.08}" cy="${h * 0.75}" r="${h * 0.38}" fill="${s}" opacity="0.06"/>
      <rect x="${w * 0.34}" y="${h * 0.12}" width="5" height="${h * 0.76}" rx="3" fill="${s}" opacity="0.1"/>
      <rect x="${w * 0.48}" y="${h * 0.32}" width="${h * 0.55}" height="4" rx="2" fill="${s}" opacity="0.09"/>
      <rect x="${w * 0.48}" y="${h * 0.52}" width="${h * 0.38}" height="4" rx="2" fill="${s}" opacity="0.07"/>`,
    video: `<circle cx="${w * 0.8}" cy="${h * 0.5}" r="${h * 0.62}" fill="${s}" opacity="0.07"/>
      <polygon points="${w * 0.1},${h * 0.22} ${w * 0.1},${h * 0.78} ${w * 0.38},${h * 0.5}" fill="${s}" opacity="0.14"/>
      <circle cx="${w * 0.55}" cy="${h * 0.18}" r="${h * 0.22}" fill="${s}" opacity="0.07"/>`,
    audio: `<circle cx="${w * 0.78}" cy="${h * 0.5}" r="${h * 0.56}" fill="${s}" opacity="0.07"/>
      <rect x="${w * 0.07}" y="${h * 0.22}" width="5" height="${h * 0.56}" rx="3" fill="${s}" opacity="0.18"/>
      <rect x="${w * 0.15}" y="${h * 0.1}" width="5" height="${h * 0.8}" rx="3" fill="${s}" opacity="0.2"/>
      <rect x="${w * 0.23}" y="${h * 0.28}" width="5" height="${h * 0.44}" rx="3" fill="${s}" opacity="0.16"/>
      <rect x="${w * 0.31}" y="${h * 0.06}" width="5" height="${h * 0.88}" rx="3" fill="${s}" opacity="0.2"/>
      <rect x="${w * 0.39}" y="${h * 0.24}" width="5" height="${h * 0.52}" rx="3" fill="${s}" opacity="0.16"/>
      <rect x="${w * 0.47}" y="${h * 0.16}" width="5" height="${h * 0.68}" rx="3" fill="${s}" opacity="0.12"/>`,
    pdf: `<rect x="${w * 0.62}" y="${h * -0.05}" width="${h * 0.72}" height="${h * 1.1}" rx="8" fill="${s}" opacity="0.06"/>
      <rect x="${w * 0.1}" y="${h * 0.32}" width="${w * 0.38}" height="5" rx="2" fill="${s}" opacity="0.12"/>
      <rect x="${w * 0.1}" y="${h * 0.5}" width="${w * 0.28}" height="5" rx="2" fill="${s}" opacity="0.1"/>
      <rect x="${w * 0.1}" y="${h * 0.68}" width="${w * 0.34}" height="5" rx="2" fill="${s}" opacity="0.1"/>`,
    link: `<circle cx="${w * 0.78}" cy="${h * 0.42}" r="${h * 0.52}" fill="${s}" opacity="0.07"/>
      <path d="M${w * 0.06},${h * 0.5} Q${w * 0.25},${h * 0.18} ${w * 0.48},${h * 0.5} T${w * 0.9},${h * 0.5}" stroke="${s}" stroke-width="3" fill="none" opacity="0.14"/>
      <circle cx="${w * 0.06}" cy="${h * 0.5}" r="5" fill="${s}" opacity="0.18"/>`,
  };
  return (
    <div style={{ background: c.fill, height, position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        style={{ position: 'absolute', inset: 0 }}
        dangerouslySetInnerHTML={{ __html: shapeMap[type] ?? shapeMap.article }}
      />
    </div>
  );
}
