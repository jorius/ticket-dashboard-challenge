// ✏️  EDITABLE — this is where you wire your hook into the UI.
//
// Your task here:
//   1. Call your `useTickets` hook.
//   2. Handle the loading and error states.
//   3. Render the tickets with <TicketList />.
//   4. Drive the pagination controls below (Previous / Next, plus the record
//      count and page size label) from your hook's state.

import { useState } from "react";
import { TicketList } from "./components/TicketList";
import { LoadingOverlay } from "./components/LoadingOverlay";
import { useTickets } from "./hooks/useTickets";

export default function App() {
  // TODO: pull what you need from your hook, e.g.

  const [pageSize, setPageSize] = useState<number>(10);
  const [page, setPage] = useState<number>(1);
  
  const { tickets, total, loading } = useTickets({ size: pageSize, page});

  const lastPage = Math.round(total / pageSize);

  const handleOnPrevious = () => {
    setPage((prevValue) => prevValue - 1);
  };

  const handleOnNext = () => {
    setPage((prevValue) =>  (prevValue + 1) <= lastPage ? prevValue + 1 : prevValue);
  };

  return (
    <main className="app">
      <header className="app__header">
        <h1>Ticket Dashboard</h1>
        <p className="app__subtitle">Support queue overview</p>
      </header>

      {loading && <LoadingOverlay />}
      {/* Replace the empty array with the tickets from your hook. */}
      <TicketList tickets={tickets} />


      {/* Pagination controls — wire these up to your hook's pagination state. */}
      <footer className="pagination">
        <button
          type="button"
          className="pagination__btn"
          disabled={page === 1}
          onClick={handleOnPrevious}
        >
          Previous
        </button>

        <span className="pagination__info">
          {/* TODO: show total records and page size from your hook
              (the response `meta`), e.g. `36 records · 10 per page` */}
          {`${total} records · ${pageSize} per page`}
        </span>

        <button
          type="button"
          className="pagination__btn"
          disabled={page === lastPage}
          onClick={handleOnNext}
        >
          Next
        </button>
      </footer>
    </main>
  );
}
