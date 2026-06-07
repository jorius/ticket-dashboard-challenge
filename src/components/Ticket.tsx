// ✏️  EDITABLE — you may change this file freely.
//
// Presentational component for a single ticket row.
// It expects the `Ticket` type you must define and export from
// ../hooks/useTickets. Until you do, this file will NOT compile —
// that's the first thing you need to fix. (`any` is forbidden.)
import type { Ticket as TicketModel } from "../hooks/useTickets";

type TicketProps = {
  ticket: TicketModel;
};

export function Ticket({ ticket }: TicketProps) {
  return (
    <li className="ticket">
      <div className="ticket__main">
        <span className="ticket__id">{ticket.id}</span>
        <span className="ticket__title">{ticket.title}</span>
      </div>
      <div className="ticket__meta">
        <span className={`badge badge--status status--${ticket.status}`}>
          {ticket.status}
        </span>
        <span className={`badge badge--priority priority--${ticket.priority}`}>
          {ticket.priority}
        </span>
        <span className="ticket__assignee">{ticket.assignee}</span>
      </div>
    </li>
  );
}
