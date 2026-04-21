import { T, type ItemType } from '../design/tokens';
import { Icon } from './Icon';

const NAME_BY_TYPE: Record<ItemType, string> = {
  article: 'fileText',
  video: 'play',
  audio: 'mic',
  pdf: 'file',
  link: 'link2',
};

interface TypeIconProps {
  type: ItemType;
  size?: number;
}

export function TypeIcon({ type, size = 40 }: TypeIconProps) {
  const c = T.types[type] ?? T.types.link;
  const iname = NAME_BY_TYPE[type] ?? 'link2';
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 8,
        background: c.fill,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Icon name={iname} size={Math.round(size * 0.45)} color={c.stroke} strokeWidth={2} />
    </div>
  );
}
