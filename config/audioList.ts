export const audioList = [
  {
    id: "radha",
    name: "Radha Radha",
    file: require("../assets/radheyji.mp3"),
  },
  {
    id: "radha2",
    name: "Radha Radha (Premanand Ji Voice)",
    file: require("../assets/radha.mp3"),
  },
  {
    id: "ram",
    name: "Ram Ram",
    file: require("../assets/ram_ji.mp3"),
  },
  {
    id: "simran",
    name: "Waheguru Simran",
    file: require("../assets/waheguru.mp3"),
  },
  {
    id: "kelikunj",
    name: "KeliKunj Radha",
    file: require("../assets/radha_keli_kunj.mp3"),
  }
] as const;

export type AudioOption = typeof audioList[number];
