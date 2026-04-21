import React from 'react';
import { T } from '../design/tokens';
import type { Item } from '../data/items';
import { Icon } from './Icon';
import { TypeIcon } from './TypeIcon';

interface ItemCardProps {
  item: Item;
  onTap?: (item: Item) => void;
  showTimestamp?: boolean;
  onDone?: (id: number) => void;
  onDelete?: (id: number) => void;
  last?: boolean;
}

const THRESHOLD = 64;

export function ItemCard({
  item,
  onTap,
  showTimestamp = false,
  onDone,
  onDelete,
  last = false,
}: ItemCardProps) {
  const [swipeX, setSwipeX] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const startX = React.useRef<number | null>(null);

  const clientX = (e: React.MouseEvent | React.TouchEvent): number => {
    if ('touches' in e && e.touches.length > 0) return e.touches[0].clientX;
    return (e as React.MouseEvent).clientX;
  };

  const onPD = (e: React.MouseEvent | React.TouchEvent) => {
    startX.current = clientX(e);
    setDragging(true);
  };
  const onPM = (e: React.MouseEvent | React.TouchEvent) => {
    if (!dragging || startX.current === null) return;
    const dx = clientX(e) - startX.current;
    setSwipeX(Math.max(-120, Math.min(120, dx)));
  };
  const onPU = () => {
    if (swipeX > THRESHOLD) {
      onDone?.(item.id);
      setSwipeX(0);
    } else if (swipeX < -THRESHOLD) {
      onDelete?.(item.id);
      setSwipeX(0);
    } else {
      setSwipeX(0);
    }
    setDragging(false);
    startX.current = null;
  };

  const meta = [T.types[item.type]?.label, `${item.duration} min`, item.source]
    .filter(Boolean)
    .join(' · ');
  const savedLabel =
    item.savedDaysAgo === 0
      ? 'Salvato oggi'
      : item.savedDaysAgo === 1
        ? 'Salvato ieri'
        : `Salvato ${item.savedDaysAgo} giorni fa`;
  const revealOp = Math.min(Math.abs(swipeX) / THRESHOLD, 1);

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: swipeX >= 0 ? T.done : T.delete,
          display: 'flex',
          alignItems: 'center',
          justifyContent: swipeX >= 0 ? 'flex-start' : 'flex-end',
          padding: '0 22px',
          opacity: revealOp,
        }}
      >
        <Icon name={swipeX >= 0 ? 'check' : 'trash'} size={20} color="#fff" strokeWidth={2.5} />
      </div>
      <div
        onMouseDown={onPD}
        onMouseMove={onPM}
        onMouseUp={onPU}
        onMouseLeave={onPU}
        onTouchStart={onPD}
        onTouchMove={onPM}
        onTouchEnd={onPU}
        onClick={() => Math.abs(swipeX) < 6 && onTap?.(item)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '12px 20px',
          background: T.bg,
          transform: `translateX(${swipeX}px)`,
          transition: dragging ? 'none' : 'transform 0.22s ease',
          cursor: 'pointer',
          userSelect: 'none',
          touchAction: 'pan-y',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <TypeIcon type={item.type} size={40} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: T.text1,
              lineHeight: '18px',
              letterSpacing: '-0.1px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {item.title}
          </div>
          <div style={{ fontSize: 12, color: T.text3, marginTop: 2, lineHeight: '16px' }}>
            {meta}
          </div>
          {showTimestamp && (
            <div style={{ fontSize: 11, color: T.text3, marginTop: 2 }}>{savedLabel}</div>
          )}
          {item.status === 'in-corso' && item.progress > 0 && (
            <div style={{ marginTop: 5, height: 2, background: T.bgSec, borderRadius: 1 }}>
              <div
                style={{
                  height: 2,
                  width: `${item.progress * 100}%`,
                  background: T.text1,
                  borderRadius: 1,
                }}
              />
            </div>
          )}
        </div>
        {item.note && (
          <div
            style={{
              width: 5,
              height: 5,
              borderRadius: 3,
              background: T.text3,
              flexShrink: 0,
              opacity: 0.5,
            }}
          />
        )}
      </div>
      {!last && <div style={{ height: 0.5, background: T.border, marginLeft: 72 }} />}
    </div>
  );
}
