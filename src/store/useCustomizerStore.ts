
import { create } from 'zustand';

export type PartName = 'sole' | 'upper' | 'laces' | 'swoosh' | 'tongue';

export interface CustomizerState {
  selectedPart: PartName | null;
  config: Record<PartName, string>;
  customText: string;
  customTags: string[];
  setConfig: (part: PartName, value: string) => void;
  setFullConfig: (config: Record<PartName, string>) => void;
  setCustomText: (text: string) => void;
  setCustomTags: (tags: string[]) => void;
  setPart: (part: PartName | null) => void;
  resetConfig: () => void;
}

export const useCustomizerStore = create<CustomizerState>((set) => ({
  selectedPart: 'upper', // Default selection
  customText: "",
  customTags: [],
  config: {
    sole: '#ffffff',
    upper: '#eeeeee',
    laces: '#ffffff',
    swoosh: '#000000',
    tongue: '#ffffff',
  },
  setConfig: (part, value) =>
    set((state) => ({ config: { ...state.config, [part]: value } })),
  setPart: (part) => set({ selectedPart: part }),
  setFullConfig: (newConfig) => set({ config: newConfig }),
  setCustomText: (text) => set({ customText: text }),
  setCustomTags: (tags) => set({ customTags: tags }),
  resetConfig: () =>
    set({
      customText: "",
      customTags: [],
      config: {
        sole: '#ffffff',
        upper: '#eeeeee',
        laces: '#ffffff',
        swoosh: '#000000',
        tongue: '#ffffff',
      },
    }),
}));
