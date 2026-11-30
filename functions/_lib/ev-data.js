/* Home EV charging data — generated from the charging logs:
 *   goals/home-ev-charging-cost-log/files/charging-log-sep-2026.md
 *   goals/home-ev-charging-cost-log/files/charging-log-oct-2026.md
 *   goals/home-ev-charging-cost-log/files/charging-log-nov-2026.md
 * Rate: $0.24/kWh effective (off-peak $0.34 minus ~32% CARE discount + taxes).
 * Battery: 96 kWh (Mercedes EQE), charge target 90%.
 *
 * startPct/endPct are null where the log does not record battery percentages
 * (all October sessions log charger times instead; 2026-09-28 records neither).
 * Regenerate this module whenever a new session is reported.
 * Latest: session 26 (2026-11-27, 30.90 kWh metered). */

export const EV_DATA = {
  updatedAt: "2026-11-30",
  ratePerKwh: 0.24,
  currency: "USD",
  dashboardUrl: "https://truongid.com/ev-t8k2x7m4q9/",
  sessions: [
    { date: "2026-09-20", startPct: 44, endPct: 90, kwh: 44.16, cost: 10.60 },
    { date: "2026-09-22", startPct: 51, endPct: 90, kwh: 37.44, cost: 8.99 },
    { date: "2026-09-25", startPct: 51, endPct: 90, kwh: 39.80, cost: 9.55 },
    { date: "2026-09-28", startPct: null, endPct: null, kwh: 43.80, cost: 10.51 },
    { date: "2026-10-03", startPct: null, endPct: null, kwh: 73.40, cost: 17.62 },
    { date: "2026-10-06", startPct: null, endPct: null, kwh: 60.40, cost: 14.50 },
    { date: "2026-10-06", startPct: null, endPct: null, kwh: 3.20, cost: 0.77 },
    { date: "2026-10-07", startPct: null, endPct: null, kwh: 33.20, cost: 7.97 },
    { date: "2026-10-08", startPct: null, endPct: null, kwh: 44.10, cost: 10.58 },
    { date: "2026-10-11", startPct: null, endPct: null, kwh: 49.90, cost: 11.98 },
    { date: "2026-10-13", startPct: null, endPct: null, kwh: 12.20, cost: 2.93 },
    { date: "2026-10-14", startPct: null, endPct: null, kwh: 46.20, cost: 11.09 },
    { date: "2026-10-18", startPct: null, endPct: null, kwh: 47.80, cost: 11.47 },
    { date: "2026-10-19", startPct: null, endPct: null, kwh: 27.90, cost: 6.70 },
    { date: "2026-10-21", startPct: null, endPct: null, kwh: 56.90, cost: 13.66 },
    { date: "2026-10-25", startPct: null, endPct: null, kwh: 54.10, cost: 12.98 },
    { date: "2026-10-30", startPct: null, endPct: null, kwh: 60.70, cost: 14.57 },
    { date: "2026-11-02", startPct: null, endPct: null, kwh: 50.80, cost: 12.19 },
    { date: "2026-11-06", startPct: null, endPct: null, kwh: 64.00, cost: 15.36 },
    { date: "2026-11-09", startPct: null, endPct: null, kwh: 57.10, cost: 13.70 },
    { date: "2026-11-11", startPct: null, endPct: null, kwh: 41.40, cost: 9.94 },
    { date: "2026-11-15", startPct: null, endPct: null, kwh: 75.20, cost: 18.05 },
    { date: "2026-11-18", startPct: null, endPct: null, kwh: 70.40, cost: 16.90 },
    { date: "2026-11-22", startPct: null, endPct: null, kwh: 47.60, cost: 11.42 },
    { date: "2026-11-26", startPct: null, endPct: null, kwh: 32.20, cost: 7.73 },
    { date: "2026-11-27", startPct: null, endPct: null, kwh: 30.90, cost: 7.42 }
  ],
  totals: {
    september: { kwh: 165.20, cost: 39.65, sessions: 4 },
    october: { kwh: 570.00, cost: 136.82, sessions: 13 },
    november: { kwh: 469.60, cost: 112.71, sessions: 9 },
    allTime: { kwh: 1204.80, cost: 289.18, sessions: 26 }
  },
  currentWeek: { isoWeek: "2026-W49", kwh: 0, cost: 0, sessions: 0 }
};
