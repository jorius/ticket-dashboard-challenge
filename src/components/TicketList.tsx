// ✏️  EDITABLE — you may change this file freely.
//
// Renders the tickets as a table. The header row is provided; YOUR job is
// to fill in the body: map over `tickets` and render a <Ticket /> for each
// (keep the empty state for when there are none).
//
// Depends on the `Ticket` type you export from ../hooks/useTickets, so it
// won't compile until you define it.
import { Ticket } from "./Ticket";
import type { TicketShape } from "../hooks/useTickets";

type TicketListProps = {
  tickets: TicketShape[];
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
        {tickets.map((ticket) => (
          <Ticket key={`${ticket.id}-${ticket.createdAt}`} ticket={ticket} />
        ))}
        <tr className="ticket-table__empty">
          <td colSpan={COLUMN_COUNT}>No tickets to show.</td>
        </tr>
      </tbody>
    </table>
  );
}
