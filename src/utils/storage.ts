/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile, StockItem, StockMovement, Formulation, Invoice } from '../types';

const STORAGE_KEYS = {
  USER_PROFILE: 'formulapro_user_profile_v2',
  STOCKS: 'formulapro_stocks_v2',
  MOVEMENTS: 'formulapro_stock_movements_v2',
  CUSTOM_FORMULATIONS: 'formulapro_custom_formulations_v2',
  INVOICES: 'formulapro_invoices_v2'
};

export const safeLocalStorage = {
  get<T>(key: string, fallback: T): T {
    try {
      if (typeof window === 'undefined') return fallback;
      const data = window.localStorage.getItem(key);
      if (!data) return fallback;
      return JSON.parse(data) as T;
    } catch (err) {
      console.warn(`[FORMULAPRO Storage] Erreur de lecture ${key}:`, err);
      return fallback;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`[FORMULAPRO Storage] Erreur d'écriture ${key}:`, err);
    }
  },

  remove(key: string): void {
    try {
      if (typeof window === 'undefined') return;
      window.localStorage.removeItem(key);
    } catch (err) {
      console.warn(`[FORMULAPRO Storage] Erreur de suppression ${key}:`, err);
    }
  }
};

export { STORAGE_KEYS };
