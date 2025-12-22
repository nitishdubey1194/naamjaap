import { create } from "zustand";
import { db } from "../lib/db";

interface CounterState {
  count: number;
  loadTodayCount: () => void;
  increment: () => void;
  incrementBy: (value: number) => void;
}

export const useCounterStore = create<CounterState>((set, get) => ({
  count: 0,

  loadTodayCount: () => {
    try {
      const today = new Date().toISOString().split("T")[0];

      const row = db.getFirstSync<{ count: number }>(
        `SELECT count FROM counter_logs WHERE date = ? LIMIT 1`,
        [today]
      );

      set({ count: row?.count ?? 0 });
    } catch (error) {
      console.error("Error loading today's count:", error);
    }
  },

  increment: () => {
    const today = new Date().toISOString().split("T")[0];
    const current = get().count;
    const updated = current + 1;

    set({ count: updated });

    try {
      const existing = db.getFirstSync<{ id: number }>(
        `SELECT id FROM counter_logs WHERE date = ? LIMIT 1`,
        [today]
      );

      if (existing) {
        db.runSync(`UPDATE counter_logs SET count = ? WHERE date = ?`, [
          updated,
          today,
        ]);
      } else {
        db.runSync(`INSERT INTO counter_logs (date, count) VALUES (?, ?)`, [
          today,
          updated,
        ]);
      }
    } catch (error) {
      console.error("Error updating count:", error);
      set({ count: current });
    }
  },
  incrementBy: (value: number) => {
    if (value <= 0) return;

    const today = new Date().toISOString().split("T")[0];
    const current = get().count;
    const updated = current + value;

    set({ count: updated });

    try {
      const existing = db.getFirstSync<{ id: number }>(
        `SELECT id FROM counter_logs WHERE date = ? LIMIT 1`,
        [today]
      );

      if (existing) {
        db.runSync(`UPDATE counter_logs SET count = ? WHERE date = ?`, [
          updated,
          today,
        ]);
      } else {
        db.runSync(`INSERT INTO counter_logs (date, count) VALUES (?, ?)`, [
          today,
          updated,
        ]);
      }
    } catch (error) {
      console.error("Error updating count:", error);
      set({ count: current }); // rollback
    }
  },
}));
