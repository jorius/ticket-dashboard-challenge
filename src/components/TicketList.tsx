// ✏️  EDITABLE — you may change this file freely.
//
// Renders the tickets as a table. The header row is provided; YOUR job is
// to fill in the body: map over `tickets` and render a <Ticket /> for each
// (keep the empty state for when there are none).
//
// Depends on the `Ticket` type you export from ../hooks/useTickets, so it
// won't compile until you define it.
import { Ticket } from "./Ticket";
import type { Ticket as TicketModel } from "../hooks/useTickets";

type TicketListProps = {
  tickets: TicketModel[];
};

const COLUMN_COUNT = 6;

export function TicketList({ tickets }: TicketListProps) {
  return (
    <table className="ticket-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Status</th>
          <th>Priority</th>
          <th>Assignee</th>
          <th>Created</th>
        </tr>
      </thead>
      <tbody>
        {/*
          TODO: render the rows.
          - map over `tickets` and return a <Ticket /> for each one
          - remember a stable `key`
          - the <Ticket /> component below already renders a table row
          - when `tickets` is empty, keep showing the empty row below
        */}
        <tr className="ticket-table__empty">
          <td colSpan={COLUMN_COUNT}>No tickets to show.</td>
        </tr>
      </tbody>
    </table>
  );
}
