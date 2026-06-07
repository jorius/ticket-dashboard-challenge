// ✏️  EDITABLE — this is where you wire your hook into the UI.
//
// Your task here:
//   1. Call your `useTickets` hook.
//   2. Handle the loading and error states.
//   3. Render the tickets with <TicketList />.
//   4. (Stretch) add controls for filtering, sorting and pagination.

import { TicketList } from "./components/TicketList";
// import { useTickets } from "./hooks/useTickets";

export default function App() {
  // TODO: const { tickets, loading, error /* ... */ } = useTickets();

  return (
    <main className="app">
      <header className="app__header">
        <h1>Ticket Dashboard</h1>
        <p className="app__subtitle">Support queue overview</p>
      </header>

      {/* TODO: render a loading state while the request is in flight. */}
      {/* TODO: render an error state if the request fails. */}
      {/* TODO: (stretch) add filter / sort / pagination controls here. */}

      {/* Replace the empty array with the tickets from your hook. */}
      <TicketList tickets={[]} />
    </main>
  );
}
