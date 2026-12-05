interface Props {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function TicketPagination({
  page,
  totalPages,
  onPageChange,
}: Props) {
  return (
    <div className="pagination">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </button>

      <span>Page {page} of {totalPages}</span>

      <button
        disabled={page >= totalPages || totalPages === 0}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}