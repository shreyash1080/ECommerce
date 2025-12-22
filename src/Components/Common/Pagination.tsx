import { useEffect, useState } from "react";
import style from "../Styles/Pagination.module.css";

interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange?: (newPage: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  page,
  pageCount,
  onPageChange,
}) => {
  const [pages, setPages] = useState<number[]>([]);

  useEffect(() => {
    const maxVisible = pageCount > 10 ? 10 : pageCount;
    if (pages.length === 0) {
      const arr = Array.from({ length: maxVisible }, (_, index) => index + 1);
      setPages(arr);
    }
  }, [pageCount, pages.length]);

  useEffect(() => {
    if (pages.length > 0) {
      if (page > pages[pages.length - 1]) {
        const diff = page - pages[pages.length - 1];
        setPages((prev) => prev.map((p) => p + diff));
      }
      if (page < pages[0]) {
        const diff = pages[0] - page;
        setPages((prev) => prev.map((p) => p - diff));
      }
    }
  }, [page, pages]);

  function handleClickNext() {
    if (page < pageCount && onPageChange) {
      onPageChange(page + 1);
    }
  }

  function handleClickPrevious() {
    if (page > 1 && onPageChange) {
      onPageChange(page - 1);
    }
  }
console.log("Rendering Pagination: ", { page, pageCount, pages });
  return (
    <div className={style.pagination}>
      <div className={style.page}>
        <span>
          Page {page} of {pageCount}
        </span>
      </div>

      <div className={style.paginationContontainer}>
        <div className={style.Previous}>
          <button
            onClick={handleClickPrevious}
            disabled={page === 1}
            className={page === 1 ? style.disabledBtn : ""}
          >
            Previous
          </button>
        </div>

        {pages.map((p) => (
          <div className={style.buttonContainer} key={p}>
            <button
              onClick={() => {
                if (onPageChange) onPageChange(p);
              }}
              className={p === page ? style.active : ""}
            >
              {p}
            </button>
          </div>
        ))}

        <div className={style.Next}>
          <button
            onClick={handleClickNext}
            disabled={page >= pageCount}
            className={page >= pageCount ? style.disabledBtn : ""}
          >
            Next
          </button>
        </div>
      </div>

      <div></div>
    </div>
  );
};

export default Pagination;