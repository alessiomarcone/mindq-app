import { T } from '../design/tokens';
import type { Item } from '../data/items';
import { Icon } from '../components/Icon';
import { TypeIcon } from '../components/TypeIcon';
import { ItemCard } from '../components/ItemCard';
import { SectionLabel } from '../components/primitives';
import type { NavigateFn } from '../navigation';

interface HomeScreenProps {
  items: Item[];
  navigate: NavigateFn;
}

const TIME_PRESETS = [
  { label: '5 min', min: 5 },
  { label: '15 min', min: 15 },
  { label: '30 min', min: 30 },
  { label: '60+', min: 60 },
];

export function HomeScreen({ items, navigate }: HomeScreenProps) {
  const inCorso = items.find((i) => i.status === 'in-corso');
  const recent = items.filter((i) => i.status === 'da-consumare').slice(0, 5);
  const totalMin = items.reduce((s, i) => s + i.duration, 0);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;

  return (
    <div
      className="screen-back"
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        background: T.bg,
      }}
    >
      <div style={{ paddingTop: 62, paddingBottom: 0, background: T.bg, zIndex: 10 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 60,
            padding: '0 20px',
          }}
        >
          <div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: T.text1,
                letterSpacing: '-0.5px',
                lineHeight: '28px',
              }}
            >
              MindQ
            </div>
            <div style={{ fontSize: 13, color: T.text3, marginTop: 0 }}>
              {items.length} in coda · {h}h {m}m totali
            </div>
          </div>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              background: T.bgSec,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 500, color: T.text2 }}>MR</span>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 90 }}>
        <SectionLabel top={20}>Quanto tempo hai?</SectionLabel>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 6,
            padding: '0 20px',
          }}
        >
          {TIME_PRESETS.map((p) => (
            <button
              key={p.min}
              onClick={() => navigate('results', { time: p.min })}
              style={{
                height: 44,
                borderRadius: 8,
                border: `0.5px solid ${T.borderSolid}`,
                background: T.bg,
                fontSize: 14,
                fontWeight: 500,
                color: T.text1,
                cursor: 'pointer',
                fontFamily: T.font,
                transition: 'background 0.12s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = T.bgSec)}
              onMouseLeave={(e) => (e.currentTarget.style.background = T.bg)}
            >
              {p.label}
            </button>
          ))}
        </div>

        {inCorso && (
          <>
            <SectionLabel>Continua</SectionLabel>
            <div style={{ padding: '0 20px' }}>
              <div
                onClick={() => navigate('reader', { item: inCorso })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: `0.5px solid ${T.borderSolid}`,
                  cursor: 'pointer',
                  background: T.bg,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = T.bgSec)}
                onMouseLeave={(e) => (e.currentTarget.style.background = T.bg)}
              >
                <TypeIcon type={inCorso.type} size={44} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: T.text1,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      letterSpacing: '-0.1px',
                    }}
                  >
                    {inCorso.title}
                  </div>
                  <div style={{ fontSize: 12, color: T.text3, marginTop: 2 }}>
                    {T.types[inCorso.type]?.label} ·{' '}
                    {Math.round(inCorso.duration * (1 - inCorso.progress))} min rimanenti
                  </div>
                  <div style={{ marginTop: 6, height: 2, background: T.bgSec, borderRadius: 1 }}>
                    <div
                      style={{
                        height: 2,
                        width: `${inCorso.progress * 100}%`,
                        background: T.text1,
                        borderRadius: 1,
                      }}
                    />
                  </div>
                </div>
                <Icon name="chevronRight" size={14} color={T.text3} />
              </div>
            </div>
          </>
        )}

        <SectionLabel action="Vedi tutti" onAction={() => navigate('queue')}>
          Ultimi salvati
        </SectionLabel>
        <div>
          {recent.map((item, i) => (
            <ItemCard
              key={item.id}
              item={item}
              onTap={() => navigate('reader', { item })}
              last={i === recent.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
