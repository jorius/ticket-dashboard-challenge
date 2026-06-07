/* ════════════════════════════════════════════════════════════════════
 * 👇 YOUR TASK — implement this hook 👇
 * ────────────────────────────────────────────────────────────────────
 * This is the ONLY file you are required to implement. You own its
 * public API and its types.
 *
 * What we're looking for:
 *   1. Fetch the data using `fetchTickets()` from "../data/ticketsApi".
 *   2. Model the data: inspect src/data/mockTickets.json and define +
 *      export a `Ticket` type from this file. (TicketList.tsx and
 *      Ticket.tsx already import `Ticket` from here — the project will
 *      not compile until you export it. Fixing that is step one.)
 *      Note: `any` is forbidden (enforced by ESLint).
 *   3. Manage async state: loading, error, and the loaded tickets.
 *   4. Add (in-memory) filtering, sorting and pagination.
 *   5. Return a clean, well-typed API for App.tsx to consume.
 *
 * Notes:
 *   - The data layer is deliberately untyped (`unknown[]`). Validate /
 *     narrow it as you see fit.
 *   - The app runs in <StrictMode>, so effects run twice in dev —
 *     handle cleanup so you don't set state after unmount.
 *   - There is no single "right" API shape. Design what you'd want to
 *     consume from a component, and be ready to explain your choices.
 * ════════════════════════════════════════════════════════════════════ */

// import { useEffect, useState } from "react";
// import { fetchTickets } from "../data/ticketsApi";

// TODO: define and export your `Ticket` type here.

// TODO: implement and export your `useTickets` hook here.
export function useTickets() {
  throw new Error("useTickets() is not implemented yet.");
}
