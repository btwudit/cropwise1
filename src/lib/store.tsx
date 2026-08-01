import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  defaultCommunityAlert,
  defaultCrops,
  defaultExpenses,
  defaultFarm,
  defaultNotifications,
  defaultPremium,
  defaultRecommendations,
  defaultScans,
  defaultTasks,
  defaultTimeline,
  defaultUser,
  defaultWeather,
} from "@/data/mock";
import type {
  CommunityAlert,
  CropScan,
  Expense,
  Farm,
  FarmCrop,
  Notification,
  PremiumStatus,
  Recommendation,
  Task,
  TimelineEntry,
  User,
  Weather,
} from "@/data/types";

/**
 * Prototype persistence layer.
 *
 * All app state lives in one localStorage document (`cropwise.state.v1`) whose
 * shape mirrors the future database tables, so each slice can be replaced by a
 * Cloud query later without changing components.
 */

const STORAGE_KEY = "cropwise.state.v1";

export interface AppState {
  onboarded: boolean;
  signedIn: boolean;
  user: User;
  farm: Farm;
  crops: FarmCrop[];
  tasks: Task[];
  scans: CropScan[];
  expenses: Expense[];
  notifications: Notification[];
  weather: Weather;
  recommendations: Recommendation[];
  communityAlert: CommunityAlert;
  premium: PremiumStatus;
  timeline: TimelineEntry[];
  savedTreatments: string[];
}

export const initialState: AppState = {
  onboarded: false,
  signedIn: false,
  user: defaultUser,
  farm: defaultFarm,
  crops: defaultCrops,
  tasks: defaultTasks,
  scans: defaultScans,
  expenses: defaultExpenses,
  notifications: defaultNotifications,
  weather: defaultWeather,
  recommendations: defaultRecommendations,
  communityAlert: defaultCommunityAlert,
  premium: defaultPremium,
  timeline: defaultTimeline,
  savedTreatments: [],
};

type StoreValue = {
  state: AppState;
  hydrated: boolean;
  set: (patch: Partial<AppState> | ((prev: AppState) => Partial<AppState>)) => void;
  reset: () => void;
  /* task helpers */
  toggleTask: (id: string) => void;
  addTask: (task: Task) => void;
  /* scans */
  addScan: (scan: CropScan) => void;
  /* crops */
  addCrop: (crop: FarmCrop) => void;
  removeCrop: (id: string) => void;
  /* expenses */
  addExpense: (expense: Expense) => void;
  removeExpense: (id: string) => void;
  /* notifications */
  markAllRead: () => void;
  /* timeline */
  addTimelineEntry: (entry: TimelineEntry) => void;
  toggleSavedTreatment: (id: string) => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function newId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);
  const [hydrated, setHydrated] = useState(false);
  const ready = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AppState>;
        setState({ ...initialState, ...parsed });
      }
    } catch {
      /* corrupt payload — fall back to defaults */
    }
    ready.current = true;
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* quota / private mode — prototype keeps working in memory */
    }
  }, [state]);

  const set = useCallback<StoreValue["set"]>((patch) => {
    setState((prev) => ({ ...prev, ...(typeof patch === "function" ? patch(prev) : patch) }));
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      state,
      hydrated,
      set,
      reset: () => {
        setState(initialState);
        try {
          window.localStorage.removeItem(STORAGE_KEY);
        } catch {
          /* ignore */
        }
      },
      toggleTask: (id) =>
        set((prev) => ({
          tasks: prev.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task,
          ),
        })),
      addTask: (task) => set((prev) => ({ tasks: [task, ...prev.tasks] })),
      addScan: (scan) => set((prev) => ({ scans: [scan, ...prev.scans] })),
      addCrop: (crop) => set((prev) => ({ crops: [...prev.crops, crop] })),
      removeCrop: (id) => set((prev) => ({ crops: prev.crops.filter((c) => c.id !== id) })),
      addExpense: (expense) => set((prev) => ({ expenses: [expense, ...prev.expenses] })),
      removeExpense: (id) =>
        set((prev) => ({ expenses: prev.expenses.filter((e) => e.id !== id) })),
      markAllRead: () =>
        set((prev) => ({ notifications: prev.notifications.map((n) => ({ ...n, read: true })) })),
      addTimelineEntry: (entry) => set((prev) => ({ timeline: [entry, ...prev.timeline] })),
      toggleSavedTreatment: (id) =>
        set((prev) => ({
          savedTreatments: prev.savedTreatments.includes(id)
            ? prev.savedTreatments.filter((x) => x !== id)
            : [...prev.savedTreatments, id],
        })),
    }),
    [state, hydrated, set],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
