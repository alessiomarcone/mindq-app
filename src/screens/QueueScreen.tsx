import React from 'react';
import { T, type ItemType } from '../design/tokens';
import type { Item, ItemStatus } from '../data/items';
import { Icon } from '../components/Icon';
import { ItemCard } from '../components/ItemCard';
import { Chip, DateSep } from '../components/primitives';
import type { NavigateFn, ShowToastFn } from '../navigation';

interface QueueScreenProps {
  items: Item[];
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;
  navigate: NavigateFn;
  showToast: ShowToastFn;
}

type Tab = 'da-consumare' | 'in-corso' | 'fatto';
type FilterType = 'all' | ItemType;

export function QueueScreen({ items, setItems, navigate, showToast }: QueueScreenProps) {
  const [tab, setTab] = React.useState<Tab>('da-consumare');
  const [filterType, setFilterType] = React.useState<FilterType>('all');

  const byStatus: Record<Tab, Item[]> = {
    'da-consumare': items.filter((i) => i.status === 'da-consumare'),
    'in-corso': items.filter((i) => i.status === 'in-corso'),
    fatto: items.filter((i) => i.status === 'fatto'),
  };
  const totalMin = items.reduce((s, i) => s + i.duration, 0);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;

  const baseList = byStatus[tab];
  const filtered = filterType === 'all' ? baseList : baseList.filter((i) => i.type === filterType);

  const allTypeFilters: { id: FilterType; label: string; count: number }[] = [
    { id: 'all', label: 'Tutti', count: baseList.length },
    { id: 'article', label: 'Articoli', count: baseList.filter((i) => i.type === 'article').length },
    { id: 'video', label: 'Video', count: baseList.filter((i) => i.type === 'video').length },
    { id: 'audio', label: 'Audio', count: baseList.filter((i) => i.type === 'audio').length },
    { id: 'pdf', label: 'PDF', count: baseList.filter((i) => i.type === 'pdf').length },
    { id: 'link', label: 'Link', count: baseList.filter((i) => i.type === 'link').length },
  ];
  const typeFilters = allTypeFilters.filter((f) => f.id === 'all' || f.count > 0);

  const markDone = (id: number) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: 'fatto' as ItemStatus } : i)),
    );
    showToast('Marcato come fatto', () =>
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status: tab as ItemStatus } : i))),
    );
  };
  const deleteItem = (id: number) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, status: 'deleted' as ItemStatus } : i)),
    );
    showToast('Eliminato', () =>
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status: tab as ItemStatus } : i))),
    );
  };

  const groups = [
    { label: 'Oggi', items: filtered.filter((i) => i.savedDaysAgo === 0) },
    { label: 'Ieri', items: filtered.filter((i) => i.savedDaysAgo === 1) },
    {
      label: 'Questa settimana',
      items: filtered.filter((i) => i.savedDaysAgo >= 2 && i.savedDaysAgo <= 6),
    },
    {
      label: 'Questo mese',
      items: filtered.filter((i) => i.savedDaysAgo >= 7 && i.savedDaysAgo <= 29),
    },
    { label: 'Prima', items: filtered.filter((i) => i.savedDaysAgo >= 30) },
  ].filter((g) => g.items.length > 0);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'da-consumare', label: 'Da consumare', count: byStatus['da-consumare'].length },
    { id: 'in-corso', label: 'In corso', count: byStatus['in-corso'].length },
    { id: 'fatto', label: 'Fatto', count: byStatus.fatto.length },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        background: T.bg,
      }}
    >
      <div style={{ paddingTop: 62, background: T.bg, flexShrink: 0 }}>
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
              Coda
            </div>
            <div style={{ fontSize: 13, color: T.text3 }}>
              {items.filter((i) => i.status !== 'deleted').length} elementi · {h}h {m}m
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
            <Icon name="search" size={16} color={T.text2} strokeWidth={2} />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            borderBottom: `0.5px solid ${T.borderSolid}`,
            padding: '0 20px',
          }}
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTab(t.id);
                setFilterType('all');
              }}
              style={{
                padding: '10px 0 11px',
                marginRight: 20,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: T.font,
                display: 'flex',
                alignItems: 'baseline',
                gap: 4,
                borderBottom: tab === t.id ? `2px solid ${T.text1}` : '2px solid transparent',
                marginBottom: -0.5,
              }}
            >
              <span
                style={{ fontSize: 14, fontWeight: 500, color: tab === t.id ? T.text1 : T.text2 }}
              >
                {t.label}
              </span>
              {t.count > 0 && <span style={{ fontSize: 11, color: T.text3 }}>{t.count}</span>}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            gap: 6,
            overflowX: 'auto',
            padding: '10px 20px',
            scrollbarWidth: 'none',
          }}
        >
          {typeFilters.map((f) => (
            <Chip
              key={f.id}
              label={f.label}
              count={f.count}
              active={filterType === f.id}
              onClick={() => setFilterType(f.id)}
            />
          ))}
        </div>

        <div
          style={{ display: 'flex', justifyContent: 'space-between', padding: '0 20px 10px' }}
        >
          <span
            style={{
              fontSize: 11,
              color: T.text3,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            Oggi
          </span>
          <span
            style={{
              fontSize: 11,
              color: T.text3,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            Più recenti ↓
          </span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 90 }}>
        {groups.length === 0 && (
          <div style={{ padding: '60px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 15, color: T.text2, marginBottom: 6 }}>
              Ancora nulla da consumare
            </div>
            <div style={{ fontSize: 13, color: T.text3 }}>Salva qualcosa e ritrova qui.</div>
          </div>
        )}
        {groups.map((g) => (
          <div key={g.label}>
            <DateSep label={g.label} />
            {g.items.map((item, i) => (
              <ItemCard
                key={item.id}
                item={item}
                onTap={() => navigate('reader', { item })}
                showTimestamp={false}
                onDone={markDone}
                onDelete={deleteItem}
                last={i === g.items.length - 1}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
