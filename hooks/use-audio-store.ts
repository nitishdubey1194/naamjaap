import { create } from "zustand";

interface AudioState {
  selectedAudio: string; // id of audio
  setSelectedAudio: (id: string) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  selectedAudio: "radha", // default
  setSelectedAudio: (id) => set({ selectedAudio: id }),
}));
