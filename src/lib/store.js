// CareerSarthi360 — Global State (Zustand)
import { create } from 'zustand';

export const useStore = create((set) => ({
    // Language
    language: 'hi',
    setLanguage: (lang) => set({ language: lang }),
    toggleLanguage: () => set((state) => ({ language: state.language === 'hi' ? 'en' : 'hi' })),

    // Auth (mock for UI)
    user: null,
    isAuthenticated: false,
    setUser: (user) => set({ user, isAuthenticated: !!user }),
    logout: () => set({ user: null, isAuthenticated: false }),

    // UI
    sidebarOpen: false,
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    closeSidebar: () => set({ sidebarOpen: false }),

    mobileNavOpen: false,
    toggleMobileNav: () => set((state) => ({ mobileNavOpen: !state.mobileNavOpen })),
    closeMobileNav: () => set({ mobileNavOpen: false }),

    chatWidgetOpen: false,
    toggleChatWidget: () => set((state) => ({ chatWidgetOpen: !state.chatWidgetOpen })),
    closeChatWidget: () => set({ chatWidgetOpen: false }),

    // Search
    searchQuery: '',
    setSearchQuery: (query) => set({ searchQuery: query }),

    // Filters
    filters: {
        state: [],
        category: [],
        education: [],
        ageMin: 18,
        ageMax: 45,
        salaryMin: 0,
        salaryMax: 200000,
        status: 'all',
        jobType: 'all',
        workMode: 'all',
        experience: 'all',
        industry: '',
        sortBy: 'latest',
    },
    setFilter: (key, value) => set((state) => ({
        filters: { ...state.filters, [key]: value }
    })),
    resetFilters: () => set({
        filters: {
            state: [], category: [], education: [],
            ageMin: 18, ageMax: 45, salaryMin: 0, salaryMax: 200000,
            status: 'all', jobType: 'all', workMode: 'all',
            experience: 'all', industry: '', sortBy: 'latest',
        }
    }),

    // Bookmarks (local storage for now)
    bookmarks: [],
    toggleBookmark: (itemType, itemId) => set((state) => {
        const exists = state.bookmarks.find(b => b.itemType === itemType && b.itemId === itemId);
        if (exists) {
            return { bookmarks: state.bookmarks.filter(b => !(b.itemType === itemType && b.itemId === itemId)) };
        }
        return { bookmarks: [...state.bookmarks, { itemType, itemId, createdAt: new Date() }] };
    }),
    isBookmarked: (itemType, itemId) => false, // computed in component
}));
