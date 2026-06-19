import Button from './Button';

export default function Pagination({ page = 0, totalPages = 1, onPage }) {
  return (
    <div className="flex items-center justify-end gap-3 py-3 text-sm">
      <Button variant="secondary" disabled={page <= 0} onClick={() => onPage(page - 1)}>Anterior</Button>
      <span>{page + 1} / {Math.max(totalPages, 1)}</span>
      <Button variant="secondary" disabled={page + 1 >= totalPages} onClick={() => onPage(page + 1)}>Proxima</Button>
    </div>
  );
}
