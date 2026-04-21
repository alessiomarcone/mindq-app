import React from 'react';
import { T } from './design/tokens';
import { INITIAL_ITEMS, type Item } from './data/items';
import { IOSDevice } from './components/IOSFrame';
import { BottomNav, FAB, Toast } from './components/primitives';
import { HomeScreen } from './screens/HomeScreen';
import { QueueScreen } from './screens/QueueScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { ReaderScreen } from './screens/ReaderScreen';
import { FABSheet } from './overlays/FABSheet';
import { SavePanel } from './overlays/SavePanel';
import type { NavigateFn, Screen } from './navigation';

const SCREEN_STORAGE_KEY = 'mq_screen';

function isScreen(value: string | null): value is Screen {
  return value === 'home' || value === 'queue' || value === 'results' || value === 'reader';
}

interface ToastState {
  msg: string;
  undo?: () => void;
}

export function App() {
  const [screen, setScreen] = React.useState<Screen>(() => {
    const saved = localStorage.getItem(SCREEN_STORAGE_KEY);
    return isScreen(saved) ? saved : 'home';
  });
  const [navTab, setNavTab] = React.useState<'home' | 'queue'>('home');
  const [resultTime, setResultTime] = React.useState(15);
  const [readerItem, setReaderItem] = React.useState<Item | null>(null);
  const [items, setItems] = React.useState<Item[]>(INITIAL_ITEMS);
  const [showFAB, setShowFAB] = React.useState(false);
  const [showSave, setShowSave] = React.useState(false);
  const [toast, setToast] = React.useState<ToastState | null>(null);
  const toastTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    localStorage.setItem(SCREEN_STORAGE_KEY, screen);
  }, [screen]);

  const showToast = React.useCallback((msg: string, undo?: () => void) => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    setToast({ msg, undo });
    toastTimer.current = window.setTimeout(() => setToast(null), 4000);
  }, []);

  const navigate: NavigateFn = (target, params = {}) => {
    if (target === -1) {
      setScreen('home');
      return;
    }
    if (target === 'home') {
      setScreen('home');
      setNavTab('home');
    } else if (target === 'queue') {
      setScreen('queue');
      setNavTab('queue');
    } else if (target === 'results') {
      setResultTime(params.time ?? 15);
      setScreen('results');
    } else if (target === 'reader' && params.item) {
      setReaderItem(params.item);
      setScreen('reader');
    }
  };

  const handleNavChange = (tab: 'home' | 'queue') => {
    setNavTab(tab);
    setScreen(tab === 'home' ? 'home' : 'queue');
  };

  const showBottomChrome = screen !== 'reader';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: 20,
      }}
    >
      <IOSDevice width={393} height={852} dark={false}>
        <div
          style={{ position: 'relative', height: '100%', background: T.bg, overflow: 'hidden' }}
        >
          {screen === 'home' && <HomeScreen items={items} navigate={navigate} />}
          {screen === 'queue' && (
            <QueueScreen
              items={items.filter((i) => i.status !== 'deleted')}
              setItems={setItems}
              navigate={navigate}
              showToast={showToast}
            />
          )}
          {screen === 'results' && (
            <ResultsScreen time={resultTime} items={items} navigate={navigate} />
          )}
          {screen === 'reader' && readerItem && (
            <ReaderScreen
              item={readerItem}
              navigate={navigate}
              showToast={showToast}
              setItems={setItems}
            />
          )}

          {showBottomChrome && <BottomNav active={navTab} onChange={handleNavChange} />}
          {showBottomChrome && <FAB onClick={() => setShowFAB(true)} />}

          {showFAB && (
            <FABSheet
              onClose={() => setShowFAB(false)}
              onSave={() => {
                setShowFAB(false);
                setShowSave(true);
              }}
            />
          )}
          {showSave && (
            <SavePanel
              onClose={() => {
                setShowSave(false);
                showToast('Salvato in coda');
              }}
            />
          )}

          {toast && <Toast message={toast.msg} onUndo={toast.undo} />}
        </div>
      </IOSDevice>

      <div
        style={{
          fontSize: 11,
          color: 'rgba(255,255,255,0.3)',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
        }}
      >
        MindQ · Interactive Prototype
      </div>
    </div>
  );
}
