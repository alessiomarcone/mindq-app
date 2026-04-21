import { T } from '../design/tokens';
import type { Item } from '../data/items';
import { Icon } from '../components/Icon';
import { ItemCard } from '../components/ItemCard';
import { ProtagonistCard } from '../components/ProtagonistCard';
import { SectionLabel } from '../components/primitives';
import type { NavigateFn } from '../navigation';

interface ResultsScreenProps {
  time: number;
  items: Item[];
  navigate: NavigateFn;
}

export function ResultsScreen({ time, items, navigate }: ResultsScreenProps) {
  const compatible = items.filter(
    (i) => i.duration <= time && i.status !== 'fatto' && i.status !== 'deleted',
  );
  const inCorso = compatible.find((i) => i.status === 'in-corso');
  const withNote = compatible.find((i) => i.note && i.status === 'da-consumare');
  const recent = compatible.find((i) => i.status === 'da-consumare' && i.savedDaysAgo <= 7);
  const hero = inCorso ?? withNote ?? recent ?? compatible[0];
  const alternatives = compatible.filter((i) => i.id !== hero?.id).slice(0, 3);

  const timeLabel = time >= 60 ? '60+ minuti' : `${time} minuti`;

  return (
    <div
      className="screen-enter"
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        background: T.bg,
      }}
    >
      <div style={{ paddingTop: 62, flexShrink: 0, background: T.bg }}>
        <div
          style={{
            height: 60,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 20px',
          }}
        >
          <button
            onClick={() => navigate('home')}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              background: T.bgSec,
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Icon name="chevronLeft" size={18} color={T.text1} strokeWidth={2.5} />
          </button>
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: T.text1,
                letterSpacing: '-0.2px',
                lineHeight: '20px',
              }}
            >
              Hai {timeLabel}
            </div>
            <div style={{ fontSize: 13, color: T.text3 }}>Ti propongo questo</div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 90 }}>
        {!hero ? (
          <div style={{ padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 15, color: T.text2, marginBottom: 8 }}>
              Niente dura {time} minuti.
            </div>
            <div style={{ fontSize: 13, color: T.text3 }}>Vuoi provare con un tempo più lungo?</div>
          </div>
        ) : (
          <>
            <div style={{ paddingTop: 8 }}>
              <ProtagonistCard item={hero} onTap={(item) => navigate('reader', { item })} />
            </div>

            {alternatives.length > 0 && (
              <>
                <SectionLabel>Oppure</SectionLabel>
                <div>
                  {alternatives.map((item, i) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      onTap={() => navigate('reader', { item })}
                      showTimestamp
                      last={i === alternatives.length - 1}
                    />
                  ))}
                </div>

                <button
                  onClick={() => navigate('queue')}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '20px 0',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 13,
                    color: T.text2,
                    fontFamily: T.font,
                    textAlign: 'center',
                  }}
                >
                  Mostrami tutto il compatibile · {compatible.length}
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
