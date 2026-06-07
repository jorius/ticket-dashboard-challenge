// ✏️  EDITABLE — you may change this file freely.
//
// A full-screen, UI-blocking loading overlay. Render it while your hook
// reports `loading` (driven by the fetchTickets promise) so the whole UI
// is blocked until the request resolves.
export function LoadingOverlay() {
  return (
    <div
      className="loading-overlay"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="spinner" />
      <span className="loading-overlay__label">Loading tickets…</span>
    </div>
  );
}
