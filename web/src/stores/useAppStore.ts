import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ThemeMode } from '@shared/types';

interface AppState {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  expandedNodes: Record<string, boolean>;
  toggleNode: (id: string) => void;
  setNodeExpanded: (id: string, expanded: boolean) => void;
  readingProgress: Record<string, number>;
  setProgress: (sectionId: string, percent: number) => void;
  lastReadSectionId: string | null;
  setLastRead: (sectionId: string) => void;
  bookmarks: string[];
  toggleBookmark: (sectionId: string) => void;
  pruneBookmarks: (validIds: string[]) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      setTheme: (theme) => {
        document.documentElement.dataset.theme = theme;
        set({ theme });
      },
      expandedNodes: {},
      toggleNode: (id) =>
        set((s) => ({
          expandedNodes: { ...s.expandedNodes, [id]: !s.expandedNodes[id] },
        })),
      setNodeExpanded: (id, expanded) =>
        set((s) => ({
          expandedNodes: { ...s.expandedNodes, [id]: expanded },
        })),
      readingProgress: {},
      setProgress: (sectionId, percent) =>
        set((s) => ({
          readingProgress: { ...s.readingProgress, [sectionId]: percent },
        })),
      lastReadSectionId: null,
      setLastRead: (sectionId) => set({ lastReadSectionId: sectionId }),
      bookmarks: [],
      toggleBookmark: (sectionId) => {
        const { bookmarks } = get();
        set({
          bookmarks: bookmarks.includes(sectionId)
            ? bookmarks.filter((b) => b !== sectionId)
            : [...bookmarks, sectionId],
        });
      },
      pruneBookmarks: (validIds) => {
        const valid = new Set(validIds);
        set((s) => ({
          bookmarks: s.bookmarks.filter((b) => valid.has(b)),
        }));
      },
      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: 'mathworld-storage',
      partialize: (s) => ({
        theme: s.theme,
        expandedNodes: s.expandedNodes,
        readingProgress: s.readingProgress,
        lastReadSectionId: s.lastReadSectionId,
        bookmarks: s.bookmarks,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          document.documentElement.dataset.theme = state.theme;
        }
      },
    },
  ),
);
