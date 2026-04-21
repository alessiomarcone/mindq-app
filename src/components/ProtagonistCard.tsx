import { T } from '../design/tokens';
import type { Item } from '../data/items';
import { AbstractBand } from './AbstractBand';
import { Icon } from './Icon';

interface ProtagonistCardProps {
  item: Item;
  onTap?: (item: Item) => void;
}

export function ProtagonistCard({ item, onTap }: ProtagonistCardProps) {
  const c = T.types[item.type] ?? T.types.link;
  const isInCorso = item.status === 'in-corso';
  const remaining = isInCorso ? Math.round(item.duration * (1 - item.progress)) : item.duration;
  return (
    <div
      onClick={() => onTap?.(item)}
      style={{
        borderRadius: 12,
        border: `0.5px solid ${T.borderSolid}`,
        overflow: 'hidden',
        cursor: 'pointer',
        background: T.bg,
        margin: '0 20px',
      }}
    >
      <div style={{ position: 'relative' }}>
        <AbstractBand type={item.type} height={130} width={353} />
        <div style={{ position: 'absolute', top: 12, left: 14 }}>
          <div
            style={{
              background: 'rgba(255,255,255,0.92)',
              borderRadius: 6,
              padding: '3px 8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 500,
                color: T.text2,
                letterSpacing: '0.4px',
                textTransform: 'uppercase',
              }}
            >
              {c.label}
            </span>
            <span style={{ fontSize: 11, color: T.text3 }}>· {remaining} min</span>
          </div>
        </div>
      </div>
      <div style={{ padding: '14px 16px 16px' }}>
        <div
          style={{
            fontSize: 17,
            fontWeight: 500,
            color: T.text1,
            lineHeight: '22px',
            letterSpacing: '-0.2px',
            marginBottom: item.note ? 8 : 12,
          }}
        >
          {item.title}
        </div>
        {item.note && (
          <div
            style={{
              background: T.bgSec,
              borderRadius: 6,
              padding: '7px 10px',
              display: 'flex',
              gap: 6,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontSize: 15,
                color: T.text3,
                lineHeight: '1',
                marginTop: -1,
                fontStyle: 'italic',
                fontWeight: 300,
              }}
            >
              "
            </span>
            <span style={{ fontSize: 12, color: T.text2, lineHeight: '17px' }}>{item.note}</span>
          </div>
        )}
        {isInCorso && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ height: 2, background: T.bgSec, borderRadius: 1, marginBottom: 4 }}>
              <div
                style={{
                  height: 2,
                  width: `${item.progress * 100}%`,
                  background: T.text1,
                  borderRadius: 1,
                }}
              />
            </div>
            <span style={{ fontSize: 11, color: T.text3 }}>
              {Math.round(item.progress * 100)}% completato · {remaining} min rimanenti
            </span>
          </div>
        )}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 12, color: T.text3 }}>{item.source}</span>
          <button
            style={{
              background: T.text1,
              color: '#fff',
              border: 'none',
              borderRadius: 999,
              padding: '0 14px',
              height: 32,
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              fontFamily: T.font,
            }}
          >
            {isInCorso ? 'Riprendi' : 'Inizia'}
            <Icon name="chevronRight" size={12} color="#fff" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
