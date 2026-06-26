/* ════════════════════════════════════════════════════════════════════
 * 👇 YOUR TASK — implement this hook 👇
 * ────────────────────────────────────────────────────────────────────
 * This is the ONLY file you are required to implement. You own its
 * public API and its types.
 *
 * What we're looking for:
 *   1. Fetch a page using `fetchTickets(page, size)` from
 *      "../data/ticketsApi". It resolves with a paginated response:
 *      `{ tickets, meta: { page, size, total } }`.
 *   2. Model the data: inspect src/data/mockTickets.json and define +
 *      export a `Ticket` type from this file. (TicketList.tsx and
 *      Ticket.tsx already import `Ticket` from here — the project will
 *      not compile until you export it. Fixing that is step one.)
 *      Note: `any` is forbidden (enforced by ESLint).
 *   3. Manage async state: loading, error, and the loaded tickets.
 *   4. Pagination is server-side: drive it by passing `page` / `size` to
 *      fetchTickets and re-fetching. Expose what the UI needs (e.g.
 *      total, current page, next/prev). Filtering and sorting are up to
 *      you (in-memory on the current page).
 *   5. Return a clean, well-typed API for App.tsx to consume.
 *
 * Notes:
 *   - The response `tickets` array is deliberately untyped (`unknown[]`).
 *     Validate / narrow it into your `Ticket` type as you see fit.
 *   - The app runs in <StrictMode>, so effects run twice in dev —
 *     handle cleanup so you don't set state after unmount.
 *   - There is no single "right" API shape. Design what you'd want to
 *     consume from a component, and be ready to explain your choices.
 * ════════════════════════════════════════════════════════════════════ */

import { useEffect, useState } from "react";
import { fetchTickets } from "../data/ticketsApi";

export interface TicketShape {
  id: string;
  title: string;
  status: string;
  priority: string;
  assignee: string;
  createdAt: string;
}

interface Params {
  page: number;
   size: number;
}

interface Output {
  loading: boolean;
  tickets: TicketShape[];
  total: number;
}

export function useTickets({ page, size }: Params): Output {
  const [loading, setLoading] = useState<boolean>(true);
  const [tickets, setTickets] = useState<TicketShape[]>([]);
  const [total, setTotal] = useState<number>(0);
  // const []

  useEffect(() => {
    setLoading(true);

    const fetchRequest = async () => {
      const data = await fetchTickets({ page, size });
      setLoading(false);
      setTotal(data.meta.total);
      setTickets(data.tickets as TicketShape[]);
    }

    fetchRequest();
  }, [page]);

  return {
    loading,
    tickets,
    total,
  }
}
