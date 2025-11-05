// src/components/Pagination.tsx
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
}: PaginationProps) => {
  return (
    <div className="pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="btn prev"
      >
        Previous
      </button>
      <span>
        Trang {currentPage} / {totalPages} (Tổng: {totalItems} sản phẩm)
      </span>
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="btn next"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
