/** Previous / next controls for a PagedResult from the API. */
export default function Pager({result, onPage}) {
  if (!result || result.totalPages <= 1) return null;
  return (
    <nav className="pager" aria-label="Pages">
      <button disabled={!result.hasPrevious} onClick={() => onPage(result.page - 1)}>◀ Back</button>
      <span>Page {result.page} of {result.totalPages}</span>
      <button disabled={!result.hasNext} onClick={() => onPage(result.page + 1)}>Next ▶</button>
    </nav>
  );
}
