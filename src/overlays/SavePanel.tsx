import React from 'react';
import { T } from '../design/tokens';
import { Icon } from '../components/Icon';
import { TypeIcon } from '../components/TypeIcon';
import { Backdrop } from '../components/primitives';

interface SavePanelProps {
  onClose: () => void;
}

const NEW_ITEM = {
  id: 99,
  type: 'article' as const,
  title: 'The Intelligence Trap — Why Smart People Do Dumb Things',
  source: 'Wired · wired.com',
  duration: 7,
};

type SaveStatus = 'da-consumare' | 'in-corso';

export function SavePanel({ onClose }: SavePanelProps) {
  const [note, setNote] = React.useState('');
  const [status, setStatus] = React.useState<SaveStatus>('da-consumare');
  const statusOptions: { id: SaveStatus; label: string }[] = [
    { id: 'da-consumare', label: 'Da consumare' },
    { id: 'in-corso', label: 'In corso' },
  ];
  return (
    <Backdrop onClose={onClose}>
      <div
        className="overlay-enter"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          background: T.bg,
          borderRadius: '20px 20px 0 0',
          padding: '0 0 36px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 6px' }}>
          <div
            style={{ width: 36, height: 4, borderRadius: 2, background: T.borderSolid }}
          />
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '6px 20px 12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: 6,
                background: T.text1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#fff',
                  letterSpacing: '-0.5px',
                }}
              >
                M
              </span>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: T.text1 }}>
                Salvato in MindQ
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon name="check" size={10} color={T.done} strokeWidth={2.5} />
                <span style={{ fontSize: 11, color: T.done }}>In coda</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: 13,
              color: T.text2,
              cursor: 'pointer',
              fontFamily: T.font,
            }}
          >
            Annulla
          </button>
        </div>

        <div
          style={{
            margin: '0 20px',
            padding: '10px 12px',
            borderRadius: 10,
            border: `0.5px solid ${T.borderSolid}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <TypeIcon type={NEW_ITEM.type} size={36} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: T.text1,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {NEW_ITEM.title}
            </div>
            <div style={{ fontSize: 11, color: T.text3, marginTop: 2 }}>
              {T.types[NEW_ITEM.type]?.label} · {NEW_ITEM.duration} min · {NEW_ITEM.source}
            </div>
          </div>
        </div>

        <div style={{ padding: '16px 20px 0' }}>
          <div
            style={{
              fontSize: 11,
              color: T.text3,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: 8,
            }}
          >
            Perché lo salvi?{' '}
            <span style={{ textTransform: 'none', letterSpacing: 0 }}>— opzionale</span>
          </div>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tre parole per ricordartelo dopo…"
            style={{
              width: '100%',
              minHeight: 60,
              border: `0.5px solid ${T.borderSolid}`,
              borderRadius: 8,
              padding: '10px 12px',
              fontSize: 13,
              color: T.text1,
              resize: 'none',
              fontFamily: T.font,
              outline: 'none',
              background: T.bg,
              lineHeight: '1.4',
            }}
          />
        </div>

        <div style={{ padding: '14px 20px 0' }}>
          <div
            style={{
              fontSize: 11,
              color: T.text3,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: 8,
            }}
          >
            Stato
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {statusOptions.map((s) => (
              <button
                key={s.id}
                onClick={() => setStatus(s.id)}
                style={{
                  height: 44,
                  borderRadius: 8,
                  border: `0.5px solid ${status === s.id ? T.text1 : T.borderSolid}`,
                  background: status === s.id ? T.text1 : T.bg,
                  color: status === s.id ? '#fff' : T.text1,
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  fontFamily: T.font,
                  transition: 'all 0.15s',
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 5, paddingTop: 18 }}>
          <div style={{ width: 5, height: 5, borderRadius: 3, background: T.text1 }} />
          <div style={{ width: 5, height: 5, borderRadius: 3, background: T.borderSolid }} />
        </div>
      </div>
    </Backdrop>
  );
}
