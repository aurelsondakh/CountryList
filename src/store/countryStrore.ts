import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  fetchCountryList,
  fetchCountryDetail,
} from '../services/countryService';

const PAGE_SIZE = 15;
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface CountryStore {
  countries: any[];
  visibleCountries: any[];
  selectedCountry: any | null;
  favorites: any[];

  page: number;
  loading: boolean;
  detailLoading: boolean;
  error: string;

  fetchCountries: () => Promise<void>;
  fetchDetail: (countryCode: string) => Promise<void>;
  loadMore: () => void;
  clearDetail: () => void;

  toggleFavorite: (country: any) => void;
  isFavorite: (cca3: string) => boolean;
}

export const useCountryStore = create<CountryStore>()(
  persist(
    (set, get) => ({
      countries: [],
      visibleCountries: [],
      selectedCountry: null,
      favorites: [],

      page: 1,
      loading: false,
      detailLoading: false,
      error: '',

      fetchCountries: async () => {
        try {
          set({ loading: true, error: '' });
          const data = await fetchCountryList();
          // await sleep(3000);
          set({
            countries: data,
            visibleCountries: data.slice(0, PAGE_SIZE),
            page: 1,
          });
        } catch (e) {
          set({ error: 'Something went wrong' });
        } finally {
          set({ loading: false });
        }
      },

      fetchDetail: async (countryCode: string) => {
        try {
          set({ detailLoading: true, error: '', selectedCountry: null });
          const data = await fetchCountryDetail(countryCode);
          // await sleep(3000);
          if (data && data.length > 0) {
            set({ selectedCountry: data[0] });
          } else {
            set({ error: 'Country not found' });
          }
        } catch (e) {
          set({ error: 'Failed to load country details' });
        } finally {
          set({ detailLoading: false });
        }
      },

      clearDetail: () => set({ selectedCountry: null, error: '' }),

      loadMore: () => {
        const { page, countries } = get();
        const nextPage = page + 1;
        set({
          page: nextPage,
          visibleCountries: countries.slice(0, nextPage * PAGE_SIZE),
        });
      },

      toggleFavorite: (country: any) => {
        const { favorites } = get();
        const isExist = favorites.find(f => f.cca3 === country.cca3);

        if (isExist) {
          set({ favorites: favorites.filter(f => f.cca3 !== country.cca3) });
        } else {
          set({ favorites: [...favorites, country] });
        }
      },

      isFavorite: (cca3: string) => {
        return get().favorites.some(f => f.cca3 === cca3);
      },
    }),
    {
      name: 'favcountry-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({ favorites: state.favorites }),
    },
  ),
);
