// ✏️  EDITABLE — this is where you wire your hook into the UI.
//
// Your task here:
//   1. Call your `useTickets` hook.
//   2. Handle the loading and error states.
//   3. Render the tickets with <TicketList />.
//   4. Drive the pagination controls below (Previous / Next, plus the record
//      count and page size label) from your hook's state.

import { TicketList } from "./components/TicketList";
// import { LoadingOverlay } from "./components/LoadingOverlay";
// import { useTickets } from "./hooks/useTickets";

export default function App() {
  // TODO: pull what you need from your hook, e.g.
  // const {
  //   tickets, loading, error,
  //   page, size, total,   // (size/total come from the response `meta`)
  //   nextPage, prevPage,
  // } = useTickets();

  return (
    <main className="app">
      <header className="app__header">
        <h1>Ticket Dashboard</h1>
        <p className="app__subtitle">Support queue overview</p>
      </header>

      {/* TODO: while loading, block the whole UI with the overlay:
          {loading && <LoadingOverlay />} */}
      {/* TODO: render an error state if the request fails. */}

      {/* Replace the empty array with the tickets from your hook. */}
      <TicketList tickets={[]} />

      {/* Pagination controls — wire these up to your hook's pagination state. */}
      <footer className="pagination">
        <button
          type="button"
          className="pagination__btn"
          disabled
          // TODO: onClick={prevPage}; keep disabled on the first page
        >
          Previous
        </button>

        <span className="pagination__info">
          {/* TODO: show total records and page size from your hook
              (the response `meta`), e.g. `36 records · 10 per page` */}
          0 records · 0 per page
        </span>

        <button
          type="button"
          className="pagination__btn"
          disabled
          // TODO: onClick={nextPage}; keep disabled on the last page
        >
          Next
        </button>
      </footer>
    </main>
  );
}
