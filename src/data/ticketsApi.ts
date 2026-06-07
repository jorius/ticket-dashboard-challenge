/* ════════════════════════════════════════════════════════════════════
 * 🔒  DO NOT MODIFY THIS FILE  🔒
 * ────────────────────────────────────────────────────────────────────
 * This is the "backend" for the challenge. Treat it as a black box you
 * cannot change — exactly like a real API you don't control.
 *
 * `fetchTickets()` simulates a network request: it resolves with the
 * full ticket collection after a 2s delay. There are no arguments —
 * any filtering, sorting and pagination is YOUR job, in the hook.
 *
 * The data is intentionally returned as `unknown[]`: part of the
 * exercise is to inspect mockTickets.json and model the shape yourself.
 * ════════════════════════════════════════════════════════════════════ */

import mockTickets from "./mockTickets.json";

const NETWORK_DELAY_MS = 2000;

/**
 * Simulates a backend call that returns every ticket.
 * @returns a Promise that resolves with the full ticket collection.
 */
export function fetchTickets(): Promise<unknown[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // Clone so consumers can never mutate the source dataset.
        const data = JSON.parse(JSON.stringify(mockTickets)) as unknown[];
        resolve(data);
      } catch (error) {
        reject(error);
      }
    }, NETWORK_DELAY_MS);
  });
}

/* ════════════════════════════════════════════════════════════════════
 * 🔒  END — DO NOT MODIFY ABOVE THIS LINE  🔒
 * ════════════════════════════════════════════════════════════════════ */
