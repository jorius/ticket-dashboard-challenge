// ✏️  EDITABLE — you may change this file freely.
//
// Presentational component for a single ticket — renders ONE table row.
// You'll render this from TicketList by mapping over the tickets.
//
// It expects the `Ticket` type you must define and export from
// ../hooks/useTickets. Until you do, this file will NOT compile —
// that's the first thing you need to fix. (`any` is forbidden.)
import type { Ticket as TicketModel } from "../hooks/useTickets";

type TicketProps = {
  ticket: TicketModel;
};

export function Ticket({ ticket }: TicketProps) {
  return (
    <tr className="ticket-row">
      <td className="ticket-row__id">{ticket.id}</td>
      <td className="ticket-row__title">{ticket.title}</td>
      <td>
        <span className={`badge status--${ticket.status}`}>{ticket.status}</span>
      </td>
      <td>
        <span className={`badge priority--${ticket.priority}`}>
          {ticket.priority}
        </span>
      </td>
      <td className="ticket-row__assignee">{ticket.assignee}</td>
      <td className="ticket-row__created">{ticket.createdAt}</td>
    </tr>
  );
}
