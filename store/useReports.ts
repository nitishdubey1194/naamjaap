import { db } from "../lib/db";

export type ReportItem = {
  date?: string;
  month?: string;
  year?: string;
  count?: number;
  total?: number;
};

export const getDailyReport = (): ReportItem[] => {
  return db.getAllSync<ReportItem>(
    `SELECT date, count FROM counter_logs ORDER BY date DESC`
  );
};

export const getMonthlyReport = (): ReportItem[] => {
  return db.getAllSync<ReportItem>(
    `
    SELECT 
      substr(date, 1, 7) AS month,
      SUM(count) AS total
    FROM counter_logs
    GROUP BY month
    ORDER BY month DESC
  `
  );
};

export const getYearlyReport = (): ReportItem[] => {
  return db.getAllSync<ReportItem>(
    `
    SELECT 
      substr(date, 1, 4) AS year,
      SUM(count) AS total
    FROM counter_logs
    GROUP BY year
    ORDER BY year DESC
  `
  );
};
