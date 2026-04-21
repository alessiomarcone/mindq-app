import type { Item } from './data/items';

export type Screen = 'home' | 'queue' | 'results' | 'reader';

export interface NavigateParams {
  time?: number;
  item?: Item;
}

export type NavigateFn = (target: Screen | -1, params?: NavigateParams) => void;

export type ShowToastFn = (msg: string, undo?: () => void) => void;
