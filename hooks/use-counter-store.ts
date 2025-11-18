import { create } from "zustand";
import { db } from "../lib/db";

interface CounterState {
  count: number;
  loadTodayCount: () => void;
  increment: () => void;
}

export const useCounterStore = create<CounterState>((set, get) => ({
  count: 0,
  loadTodayCount: () => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const result = db.getFirstSync<{ count: number }>(
        "SELECT count FROM counter_logs WHERE date = ?",
        [today]
      );
      if (result !== undefined) {
        set({ count: result?.count });
      }
    } catch (error) {
      console.error("Error loading today's count:", error);
    }
  },
  increment: () => {
    const today = new Date().toISOString().split("T")[0];
    const currentCount = get().count;
    const newCount = currentCount + 1;
    
    set({ count: newCount });
    
    try {
      const exists = db.getFirstSync<{ id: number }>(
        "SELECT id FROM counter_logs WHERE date = ?",
        [today]
      );
      
      if (exists) {
        db.runSync("UPDATE counter_logs SET count = ? WHERE date = ?", [
          newCount,
          today,
        ]);
      } else {
        db.runSync("INSERT INTO counter_logs (count, date) VALUES (?, ?)", [
          newCount,
          today,
        ]);
      }
    } catch (error) {
      console.error("Error updating count:", error);
      // Revert the count if database update fails
      set({ count: currentCount });
    }
  },
}));