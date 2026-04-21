import type { ItemType } from '../design/tokens';

export type ItemStatus = 'da-consumare' | 'in-corso' | 'fatto' | 'deleted';

export interface Item {
  id: number;
  type: ItemType;
  title: string;
  source: string;
  duration: number;
  savedDaysAgo: number;
  status: ItemStatus;
  progress: number;
  note: string | null;
  hasBody: boolean;
}

export const INITIAL_ITEMS: Item[] = [
  {
    id: 1,
    type: 'article',
    title: 'La mente estesa: quando il cervello si fonde con gli strumenti digitali',
    source: 'Internazionale',
    duration: 8,
    savedDaysAgo: 0,
    status: 'in-corso',
    progress: 0.38,
    note: 'per il talk di venerdì',
    hasBody: true,
  },
  {
    id: 2,
    type: 'video',
    title: 'How Attention Actually Works — Huberman Lab',
    source: 'YouTube',
    duration: 22,
    savedDaysAgo: 1,
    status: 'da-consumare',
    progress: 0,
    note: null,
    hasBody: false,
  },
  {
    id: 3,
    type: 'article',
    title: 'The Case for Slow Productivity',
    source: 'Cal Newport',
    duration: 6,
    savedDaysAgo: 1,
    status: 'da-consumare',
    progress: 0,
    note: null,
    hasBody: false,
  },
  {
    id: 4,
    type: 'audio',
    title: "Psicoanalisi e design — Ep. 12: il desiderio nell'interfaccia",
    source: 'Il Cantiere',
    duration: 34,
    savedDaysAgo: 5,
    status: 'da-consumare',
    progress: 0,
    note: null,
    hasBody: false,
  },
  {
    id: 5,
    type: 'pdf',
    title: 'Deep Work Framework — Research Summary',
    source: 'PDF · 14 pag.',
    duration: 12,
    savedDaysAgo: 7,
    status: 'da-consumare',
    progress: 0,
    note: 'da finire prima del corso',
    hasBody: false,
  },
  {
    id: 6,
    type: 'article',
    title: 'Why I Quit RSS and What I Use Instead',
    source: 'Medium',
    duration: 4,
    savedDaysAgo: 10,
    status: 'da-consumare',
    progress: 0,
    note: null,
    hasBody: false,
  },
  {
    id: 7,
    type: 'link',
    title: 'Notation — A tool for thinking in public',
    source: 'notation.app',
    duration: 3,
    savedDaysAgo: 12,
    status: 'da-consumare',
    progress: 0,
    note: null,
    hasBody: false,
  },
  {
    id: 8,
    type: 'article',
    title: "Attention Is All You Need: i cinque anni che hanno cambiato l'AI",
    source: 'Il Post',
    duration: 9,
    savedDaysAgo: 14,
    status: 'da-consumare',
    progress: 0,
    note: null,
    hasBody: false,
  },
];

export const ARTICLE_BODY: string[] = [
  "C'è un momento preciso in cui uno strumento smette di essere esterno e diventa parte di te. Non lo stai più usando: lo stai pensando.",
  "È quello che i filosofi Andy Clark e David Chalmers hanno chiamato «mente estesa» nel loro ormai classico articolo del 1998. La tesi è semplice quanto radicale: se un sistema esterno svolge la stessa funzione cognitiva che altrimenti svolgerebbe il cervello, allora fa parte della mente a tutti gli effetti.",
  "Quello che trovo affascinante non è la tesi in sé — per quanto controversa — ma le sue implicazioni pratiche per il modo in cui progettiamo gli strumenti digitali. Se un'app di note diventa letteralmente parte del tuo processo di pensiero, che responsabilità ha il suo designer?",
  "Oggi la domanda è urgente come non lo è mai stata. Gli strumenti di intelligenza artificiale generativa non si limitano ad aiutarti a ricordare o organizzare: contribuiscono attivamente al processo di formazione delle idee. La distinzione tra «io penso» e «lo strumento mi aiuta a pensare» diventa sempre più sfumata.",
  "I ricercatori del MIT hanno misurato cosa succede nel cervello quando utenti esperti di certi strumenti di produttività li usano rispetto a quando non li usano. I pattern di attivazione neurale sono significativamente diversi: il cervello sembra aver «delegato» alcune operazioni cognitive all'interfaccia stessa.",
  "Questo non è necessariamente un problema. L'uso di strumenti cognitivi è antico quanto l'uomo — dalla scrittura al calcolo mentale, ogni tecnologia che amplifica la mente cambia anche il modo in cui la mente funziona. La questione è: stiamo progettando questi strumenti in modo consapevole?",
];
