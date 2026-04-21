import type { ReactNode } from 'react';
import { T } from '../design/tokens';
import { Icon } from './Icon';

interface SectionLabelProps {
  children: ReactNode;
  action?: string;
  onAction?: () => void;
  top?: number;
}

export function SectionLabel({ children, action, onAction, top = 24 }: SectionLabelProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: `${top}px 20px 10px`,
      }}
    >
      <span
        style={{
          fontSize: 11,
          fontWeight: 400,
          color: T.text3,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
      >
        {children}
      </span>
      {action && (
        <button
          onClick={onAction}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 13,
            color: T.text2,
            cursor: 'pointer',
            fontFamily: T.font,
            padding: 0,
          }}
        >
          {action}
        </button>
      )}
    </div>
  );
}

interface BottomNavProps {
  active: 'home' | 'queue';
  onChange: (id: 'home' | 'queue') => void;
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  const tabs: { id: 'home' | 'queue'; icon: string; label: string }[] = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'queue', icon: 'list', label: 'Coda' },
  ];
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
        background: T.bg,
        borderTop: `0.5px solid ${T.borderSolid}`,
        display: 'flex',
        alignItems: 'flex-start',
        paddingTop: 10,
        paddingLeft: 20,
        zIndex: 100,
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          style={{
            width: 64,
            height: 48,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            color: active === tab.id ? T.text1 : T.text3,
            fontFamily: T.font,
          }}
        >
          <Icon
            name={tab.icon}
            size={20}
            color="currentColor"
            strokeWidth={active === tab.id ? 2.5 : 2}
          />
          <span style={{ fontSize: 10, fontWeight: active === tab.id ? 500 : 400 }}>
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
}

interface FABProps {
  onClick: () => void;
}

export function FAB({ onClick }: FABProps) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        background: T.text1,
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 101,
        boxShadow: '0 4px 16px rgba(44,44,42,0.22)',
      }}
    >
      <Icon name="plus" size={22} color="#fff" strokeWidth={2.5} />
    </button>
  );
}

interface ChipProps {
  label: string;
  count?: number;
  active?: boolean;
  onClick?: () => void;
}

export function Chip({ label, count, active, onClick }: ChipProps) {
  return (
    <button
      onClick={onClick}
      style={{
        height: 30,
        borderRadius: 999,
        padding: '0 12px',
        background: active ? T.text1 : T.bgSec,
        color: active ? '#fff' : T.text1,
        border: 'none',
        cursor: 'pointer',
        fontSize: 12,
        fontWeight: 500,
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        flexShrink: 0,
        fontFamily: T.font,
        transition: 'background 0.15s',
      }}
    >
      {label}
      {count !== undefined && (
        <span style={{ opacity: active ? 0.55 : 0.45, fontSize: 12 }}>{count}</span>
      )}
    </button>
  );
}

interface ToastProps {
  message: string;
  onUndo?: () => void;
}

export function Toast({ message, onUndo }: ToastProps) {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 82,
        left: 16,
        right: 16,
        background: T.text1,
        borderRadius: 10,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 200,
        boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
      }}
    >
      <span style={{ fontSize: 13, color: '#fff' }}>{message}</span>
      {onUndo && (
        <button
          onClick={onUndo}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            fontSize: 13,
            fontWeight: 500,
            cursor: 'pointer',
            textDecoration: 'underline',
            fontFamily: T.font,
            padding: '0 0 0 12px',
          }}
        >
          Annulla
        </button>
      )}
    </div>
  );
}

export function DateSep({ label }: { label: string }) {
  return (
    <div style={{ padding: '12px 20px 8px', background: T.bgSec }}>
      <span
        style={{
          fontSize: 11,
          color: T.text3,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
      >
        {label}
      </span>
    </div>
  );
}

interface BackdropProps {
  onClose: () => void;
  children: ReactNode;
}

export function Backdrop({ onClose, children }: BackdropProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 300 }}>
      <div
        onClick={onClose}
        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)' }}
      />
      {children}
    </div>
  );
}
