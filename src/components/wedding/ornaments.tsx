export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 180 32" fill="none" aria-hidden="true">
      <path d="M2 16h49c18 0 24-14 39-14s21 14 39 14h49M90 2v28M55 16c10 0 12 10 21 10M125 16c-10 0-12 10-21 10" stroke="currentColor" strokeWidth=".7" />
      <path d="M90 9l5 7-5 7-5-7 5-7ZM72 13c-8-1-11-7-10-9 8 0 12 5 10 9Zm36 0c8-1 11-7 10-9-8 0-12 5-10 9ZM81 23c-6 1-9 5-8 7 6-1 9-4 8-7Zm18 0c6 1 9 5 8 7-6-1-9-4-8-7Z" fill="currentColor" opacity=".7" />
      <circle cx="2" cy="16" r="1.5" fill="currentColor" /><circle cx="178" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function CornerOrnament() {
  return <svg className="corner-ornament" viewBox="0 0 50 50" fill="none" aria-hidden="true"><path d="M3 47V3h44M9 40V9h31M4 33c10-4 21-12 28-28M9 24c10 0 14-7 14-14" stroke="currentColor" strokeWidth=".7" /><path d="M17 29c-7-2-8-9-4-13 5 3 8 8 4 13Zm9-12c-3-7 2-12 7-11 1 6-2 11-7 11Z" fill="currentColor" opacity=".65" /></svg>;
}

export function Petals({ page = false }: { page?: boolean }) {
  return <div className={page ? "petals petals-page" : "petals"} aria-hidden="true">{Array.from({ length: page ? 14 : 8 }, (_, i) => <i key={i} />)}</div>;
}