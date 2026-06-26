/* ════════════════════════════════════════════════════════════════════
 * 🔒  DO NOT MODIFY THIS FILE  🔒
 * ────────────────────────────────────────────────────────────────────
 * This is the "backend" for the challenge. Treat it as a black box you
 * cannot change — exactly like a real API you don't control.
 *
 * `fetchTickets(page, size)` simulates a paginated network request: it
 * resolves with ONE page of tickets plus pagination metadata, after a 2s
 * delay. Pagination is therefore server-side — drive it from your hook by
 * passing `page` / `size`. Filtering and sorting are still YOUR job.
 *
 * The `tickets` array is intentionally typed as `unknown[]`: part of the
 * exercise is to inspect mockTickets.json and model the shape yourself.
 * ════════════════════════════════════════════════════════════════════ */

import mockTickets from "./mockTickets.json";

const NETWORK_DELAY_MS = 2000;

/** Paginated response: the page of tickets plus its pagination metadata. */
export type TicketsResponse = {
  tickets: unknown[]; // the tickets on this page (model the shape yourself)
  meta: {
    page: number; // 1-based page number that was requested
    size: number; // number of records per page
    total: number; // total number of tickets across all pages
  };
};

/**
 * Simulates a backend call that returns ONE page of tickets.
 * @param page 1-based page number (defaults to 1)
 * @param size records per page (defaults to 10)
 * @returns a Promise that resolves with the requested page + metadata.
 */
export function fetchTickets({ page = 1, size = 10 }): Promise<TicketsResponse> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // Clone so consumers can never mutate the source dataset.
        const all = JSON.parse(JSON.stringify(mockTickets)) as unknown[];
        const total = all.length;
        const start = (page - 1) * size;
        const tickets = all.slice(start, start + size);
        resolve({ tickets, meta: { page, size, total } });
      } catch (error) {
        reject(error);
      }
    }, NETWORK_DELAY_MS);
  });
}

/* ════════════════════════════════════════════════════════════════════
 * 🔒  END — DO NOT MODIFY ABOVE THIS LINE  🔒
 * ════════════════════════════════════════════════════════════════════ */
