import { T } from '../design/tokens';
import { Icon } from '../components/Icon';
import { Backdrop } from '../components/primitives';

interface FABSheetProps {
  onClose: () => void;
  onSave: () => void;
}

const OPTIONS: { icon: string; label: string; sub: string }[] = [
  { icon: 'link2', label: 'Incolla link', sub: 'Da URL o appunti' },
  { icon: 'upload', label: 'Carica file', sub: 'PDF, EPUB, audio' },
  { icon: 'mic', label: 'Registra vocale', sub: 'Nota vocale rapida' },
  { icon: 'qrCode', label: 'Scansiona QR', sub: 'Codice o testo' },
];

export function FABSheet({ onClose, onSave }: FABSheetProps) {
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
          padding: '0 0 40px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 8px' }}>
          <div
            style={{ width: 36, height: 4, borderRadius: 2, background: T.borderSolid }}
          />
        </div>
        <div
          style={{
            padding: '4px 20px 16px',
            fontSize: 13,
            fontWeight: 500,
            color: T.text2,
            letterSpacing: '0.4px',
            textTransform: 'uppercase',
          }}
        >
          Aggiungi
        </div>
        {OPTIONS.map((opt, i) => (
          <button
            key={opt.label}
            onClick={onSave}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '14px 20px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: T.font,
              borderTop: i === 0 ? `0.5px solid ${T.borderSolid}` : 'none',
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                background: T.bgSec,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon name={opt.icon} size={18} color={T.text2} strokeWidth={2} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 15, fontWeight: 500, color: T.text1 }}>{opt.label}</div>
              <div style={{ fontSize: 12, color: T.text3, marginTop: 1 }}>{opt.sub}</div>
            </div>
            <Icon
              name="chevronRight"
              size={14}
              color={T.text3}
              style={{ marginLeft: 'auto' }}
            />
          </button>
        ))}
      </div>
    </Backdrop>
  );
}
