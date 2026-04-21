export type ItemType = 'article' | 'video' | 'audio' | 'pdf' | 'link';

export interface TypeStyle {
  fill: string;
  stroke: string;
  label: string;
}

export const T = {
  bg: '#FFFFFF',
  bgSec: '#F1EFE8',
  text1: '#2C2C2A',
  text2: '#5F5E5A',
  text3: '#888780',
  border: 'rgba(44,44,42,0.1)',
  borderSolid: '#E5E3DC',
  done: '#1D9E75',
  delete: '#E24B4A',
  font: '-apple-system, "SF Pro Text", Roboto, system-ui, sans-serif',
  types: {
    article: { fill: '#B5D4F4', stroke: '#0C447C', label: 'Articolo' },
    video: { fill: '#FAC775', stroke: '#854F0B', label: 'Video' },
    audio: { fill: '#F4C0D1', stroke: '#72243E', label: 'Audio' },
    pdf: { fill: '#CECBF6', stroke: '#3C3489', label: 'PDF' },
    link: { fill: '#9FE1CB', stroke: '#085041', label: 'Link' },
  } satisfies Record<ItemType, TypeStyle>,
} as const;
