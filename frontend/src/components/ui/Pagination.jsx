import Button from "./Button";

function getPageItems(totalPages, currentPage) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis-end", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      "ellipsis-start",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    "ellipsis-start",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-end",
    totalPages,
  ];
}

export default function Pagination({
  currentPage = 1,
  totalPages = 0,
  onPageChange,
  className = "",
}) {
  if (totalPages < 1) return null;

  const safeCurrent = Math.min(Math.max(1, currentPage), totalPages);
  const pageItems = getPageItems(totalPages, safeCurrent);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages || page === safeCurrent) return;
    onPageChange?.(page);
  };

  return (
    <nav
      aria-label="Pagination"
      className={`flex w-full items-center justify-center gap-sm border-t border-line pt-md font-semibold ${className}`}
    >
      <Button
        variant="outline"
        size="small"
        className="shrink-0 whitespace-nowrap"
        disabled={safeCurrent === 1}
        onClick={() => goToPage(safeCurrent - 1)}
      >
        Previous
      </Button>

      <ul className="flex min-w-0 flex-wrap items-center justify-center gap-xs sm:gap-sm">
        {pageItems.map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              <Button
                variant={item === safeCurrent ? "primary" : "ghost"}
                size="small"
                aria-label={`Page ${item}`}
                aria-current={item === safeCurrent ? "page" : undefined}
                onClick={() => goToPage(item)}
              >
                {item}
              </Button>
            </li>
          ) : (
            <li key={item} aria-hidden="true">
              <span className="inline-flex h-9 min-w-9 items-center justify-center text-[13px] text-muted">
                &hellip;
              </span>
            </li>
          ),
        )}
      </ul>

      <Button
        variant="outline"
        size="small"
        className="shrink-0 whitespace-nowrap"
        disabled={safeCurrent === totalPages}
        onClick={() => goToPage(safeCurrent + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
