# Ticket Dashboard — Code Challenge

A small support-ticket dashboard built with **React + TypeScript + Vite**.
The data layer is mocked with Promises — there are no real network calls.

## Your task

Implement the **`useTickets`** custom hook in `src/hooks/useTickets.ts` and
wire it into the UI so the dashboard renders the tickets.

In order, you should:

1. **Fetch** a page using `fetchTickets(page, size)` from
   `src/data/ticketsApi.ts`. It resolves with
   `{ tickets, meta: { page, size, total } }`.
2. **Build the hook** — manage `loading`, `error`, and the loaded tickets.
3. **Render** the tickets: wire the hook into `App.tsx`, and fill in the
   `<TicketList />` table body (map over the tickets, render a `<Ticket />`
   row for each, and keep the empty state). The table header is provided.
4. **Paginate** via the API (pass `page` / `size` to `fetchTickets` and
   re-fetch), and **sort / filter** in the hook.

You also own the data model: inspect `src/data/mockTickets.json` and define +
export your own `Ticket` type from the hook. The response's `tickets` array
comes back as `unknown[]` on purpose.

> ⚠️ **The project does not compile on a fresh checkout — this is intentional.**
> `TicketList.tsx` and `Ticket.tsx` import a `Ticket` type that doesn't exist
> yet, so `npm run build` (and your editor) will report a missing export.
> Defining and exporting that `Ticket` type from `useTickets.ts` is step one.
>
> Also note: **`any` is forbidden** — it's enforced by ESLint (`npm run lint`).

## Rules

- 🔒 **Do not modify** `src/data/ticketsApi.ts` or `src/data/mockTickets.json`.
  Treat them as a fixed backend you don't control.
- ✏️ **Everything else is yours** — `useTickets.ts`, `App.tsx`,
  `TicketList.tsx` and `Ticket.tsx`. Change them however you like.
- There is no single correct API shape for the hook. Design something you'd
  be happy to consume from a component, and be ready to explain your choices.

## Project structure

```
src/
├── App.tsx                 # ✏️  wire the hook into the UI
├── components/
│   ├── TicketList.tsx      # ✏️  renders the table (body mapping is yours)
│   ├── Ticket.tsx          # ✏️  renders one ticket row
│   └── LoadingOverlay.tsx  # ✏️  full-screen blocking spinner (wire to `loading`)
├── hooks/
│   └── useTickets.ts       # 👈  YOUR main deliverable (starts empty)
└── data/
    ├── ticketsApi.ts       # 🔒  locked — the mocked "backend"
    └── mockTickets.json    # 🔒  locked — the dataset
```

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. On a fresh checkout you'll see an empty
dashboard — that's expected until you implement the hook.

## Notes

- The mocked `fetchTickets(page, size)` resolves after a **2 second** delay,
  so a loading state is genuinely needed.
- The app runs in `<StrictMode>`, so effects run twice in development.
  Handle cleanup accordingly.
