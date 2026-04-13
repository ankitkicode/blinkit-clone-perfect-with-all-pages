import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useSearchStore = create(
  persist(
    (set, get) => ({
      query: '',
      suggestions: [],
      recentSearches: [],
      trendingSearches: [
        'tomatoes',
        'onions',
        'milk',
        'bread',
        'eggs',
        'apples',
        'bananas',
        'rice',
        'atta',
        'oil'
      ],
      filters: {
        categories: [],
        priceRange: [0, 1000],
        rating: 0,
        inStock: false,
        organic: false
      },
      sortBy: 'relevance',
      results: [],
      isLoading: false,
      
      // Actions
      setQuery: (query) => {
        set({ query });
      },
      
      setSuggestions: (suggestions) => {
        set({ suggestions });
      },
      
      addToRecentSearches: (query) => {
        if (!query.trim()) return;
        
        const recentSearches = get().recentSearches.filter(search => search !== query);
        recentSearches.unshift(query);
        
        // Keep only last 10 searches
        if (recentSearches.length > 10) {
          recentSearches.pop();
        }
        
        set({ recentSearches });
      },
      
      clearRecentSearches: () => {
        set({ recentSearches: [] });
      },
      
      setFilters: (filters) => {
        set({ filters: { ...get().filters, ...filters } });
      },
      
      clearFilters: () => {
        set({
          filters: {
            categories: [],
            priceRange: [0, 1000],
            rating: 0,
            inStock: false,
            organic: false
          }
        });
      },
      
      setSortBy: (sortBy) => {
        set({ sortBy });
      },
      
      setResults: (results) => {
        set({ results });
      },
      
      setLoading: (isLoading) => {
        set({ isLoading });
      },
      
      clearSearch: () => {
        set({
          query: '',
          suggestions: [],
          results: [],
          filters: {
            categories: [],
            priceRange: [0, 1000],
            rating: 0,
            inStock: false,
            organic: false
          },
          sortBy: 'relevance'
        });
      }
    }),
    {
      name: 'search-storage',
      partialize: (state) => ({
        recentSearches: state.recentSearches
      })
    }
  )
);