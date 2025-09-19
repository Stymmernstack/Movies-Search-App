export default function Pagination({ page, total, pageSize, onPage }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  function pagesToShow() {
    const pages = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let p = start; p <= end; p++) pages.push(p);
    return pages;
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        className="btn-ghost"
        onClick={() => onPage(Math.max(1, page - 1))}
        disabled={page <= 1}
      >Prev</button>

      {pagesToShow().map((p) => (
        <button
          key={p}
          className={`btn ${p === page ? 'bg-blue-600 text-white border-blue-600' : 'btn-ghost'}`}
          onClick={() => onPage(p)}
        >{p}</button>
      ))}

      <button
        className="btn-ghost"
        onClick={() => onPage(Math.min(totalPages, page + 1))}
        disabled={page >= totalPages}
      >Next</button>
    </div>
  );
}
