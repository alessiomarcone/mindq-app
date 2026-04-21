import React from 'react';
import { T } from '../design/tokens';
import { ARTICLE_BODY, type Item } from '../data/items';
import { Icon } from '../components/Icon';
import { TypeIcon } from '../components/TypeIcon';
import type { NavigateFn, ShowToastFn } from '../navigation';

interface ReaderScreenProps {
  item: Item;
  navigate: NavigateFn;
  showToast: ShowToastFn;
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;
}

export function ReaderScreen({ item, navigate, showToast, setItems }: ReaderScreenProps) {
  const [progress, setProgress] = React.useState(item.progress ?? 0);
  const [fontSize, setFontSize] = React.useState(17);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const p = el.scrollTop / (el.scrollHeight - el.clientHeight);
    setProgress(Math.min(1, Math.max(0, p)));
  };

  const markDone = () => {
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, status: 'fatto', progress: 1 } : i)),
    );
    showToast('Marcato come fatto');
    navigate('home');
  };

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
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            height: 52,
            padding: '0 20px',
          }}
        >
          <button
            onClick={() => navigate(-1)}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              background: T.bgSec,
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Icon name="chevronLeft" size={16} color={T.text1} strokeWidth={2.5} />
          </button>
          <TypeIcon type={item.type} size={28} />
          <span
            style={{
              fontSize: 13,
              color: T.text2,
              flex: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {item.source}
          </span>
          <button
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          >
            <Icon name="moreV" size={18} color={T.text2} />
          </button>
        </div>
        <div style={{ height: 2, background: T.bgSec }}>
          <div
            style={{
              height: 2,
              width: `${progress * 100}%`,
              background: T.text1,
              borderRadius: 1,
              transition: 'width 0.2s',
            }}
          />
        </div>
      </div>

      <div
        onScroll={handleScroll}
        style={{ flex: 1, overflowY: 'auto', padding: '28px 24px 24px' }}
      >
        <h1
          style={{
            fontSize: 22,
            fontWeight: 500,
            color: T.text1,
            lineHeight: '30px',
            letterSpacing: '-0.5px',
            marginBottom: 16,
          }}
        >
          {item.title}
        </h1>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 28,
            paddingBottom: 20,
            borderBottom: `0.5px solid ${T.borderSolid}`,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              background: T.bgSec,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 10, fontWeight: 500, color: T.text2 }}>
              {item.source.substring(0, 2).toUpperCase()}
            </span>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: T.text2 }}>{item.source}</div>
            <div style={{ fontSize: 11, color: T.text3 }}>
              {item.duration} min · {T.types[item.type]?.label}
            </div>
          </div>
        </div>

        {item.note && (
          <div
            style={{
              background: T.bgSec,
              borderRadius: 8,
              padding: '10px 14px',
              marginBottom: 24,
              display: 'flex',
              gap: 8,
            }}
          >
            <span
              style={{
                fontSize: 18,
                color: T.text3,
                lineHeight: '1.2',
                fontStyle: 'italic',
                fontWeight: 300,
              }}
            >
              "
            </span>
            <span
              style={{ fontSize: 13, color: T.text2, lineHeight: '18px', fontStyle: 'italic' }}
            >
              {item.note}
            </span>
          </div>
        )}

        {item.hasBody ? (
          ARTICLE_BODY.map((para, i) => (
            <p
              key={i}
              style={{
                fontSize,
                color: T.text1,
                lineHeight: '1.65',
                marginBottom: 20,
                letterSpacing: '-0.1px',
                fontWeight: 400,
              }}
            >
              {para}
            </p>
          ))
        ) : (
          <>
            {[
              `Il contenuto di "${item.title}" si aprirebbe qui in modalità lettura. MindQ estrae il testo dall'articolo originale e lo presenta in un formato pulito e leggibile.`,
              `I controlli in alto permettono di regolare la dimensione del testo. La barra di avanzamento tiene traccia di dove sei arrivato, così puoi riprendere facilmente in un secondo momento.`,
              `Quando hai consumato più dell'80% del contenuto e chiudi il lettore, MindQ ti chiederà se vuoi marcarlo come fatto. Nessun dialog — solo un toast con l'opzione di annullare.`,
            ].map((para, i) => (
              <p
                key={i}
                style={{
                  fontSize,
                  color: i === 0 ? T.text1 : T.text2,
                  lineHeight: '1.65',
                  marginBottom: 20,
                  fontWeight: 400,
                  fontStyle: i > 0 ? 'italic' : 'normal',
                  opacity: i > 0 ? 0.7 : 1,
                }}
              >
                {para}
              </p>
            ))}
          </>
        )}

        <div
          style={{
            marginTop: 40,
            paddingTop: 24,
            borderTop: `0.5px solid ${T.borderSolid}`,
          }}
        >
          <button
            onClick={markDone}
            style={{
              width: '100%',
              height: 48,
              borderRadius: 12,
              background: T.text1,
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              fontSize: 15,
              fontWeight: 500,
              fontFamily: T.font,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <Icon name="check" size={16} color="#fff" strokeWidth={2.5} />
            Segna come fatto
          </button>
          <div style={{ height: 32 }} />
        </div>
      </div>

      <div
        style={{
          flexShrink: 0,
          borderTop: `0.5px solid ${T.borderSolid}`,
          padding: '10px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          background: T.bg,
        }}
      >
        <button
          onClick={() => setFontSize((s) => Math.max(14, s - 1))}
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
          }}
        >
          <span style={{ fontSize: 15, color: T.text2, fontWeight: 500, lineHeight: 1 }}>A</span>
        </button>
        <span
          style={{
            fontSize: 11,
            color: T.text3,
            width: 48,
            textAlign: 'center',
            letterSpacing: '0.3px',
            textTransform: 'uppercase',
          }}
        >
          {fontSize}px
        </span>
        <button
          onClick={() => setFontSize((s) => Math.min(24, s + 1))}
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
          }}
        >
          <span style={{ fontSize: 20, color: T.text2, fontWeight: 500, lineHeight: 1 }}>A</span>
        </button>
      </div>
    </div>
  );
}
