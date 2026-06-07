// ✏️  EDITABLE — you may change this file freely.
//
// Renders the collection of tickets.
// Like Ticket.tsx, this depends on the `Ticket` type you export from
// ../hooks/useTickets, so it won't compile until you define it.
import { Ticket } from "./Ticket";
import type { Ticket as TicketModel } from "../hooks/useTickets";

type TicketListProps = {
  tickets: TicketModel[];
};

export function TicketList({ tickets }: TicketListProps) {
  if (tickets.length === 0) {
    return <p className="empty">No tickets to show.</p>;
  }

  return (
    <ul className="ticket-list">
      {tickets.map((ticket) => (
        <Ticket key={ticket.id} ticket={ticket} />
      ))}
    </ul>
  );
}
