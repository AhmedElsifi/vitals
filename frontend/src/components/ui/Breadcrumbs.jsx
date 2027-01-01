import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({
  items = [],
  separator,
  className = "",
}) {
  if (!Array.isArray(items) || items.length === 0) return null;

  const separatorContent = separator ?? <ChevronRight />;

  return (
    <nav aria-label="Breadcrumb" className={`min-w-0 ${className}`}>
      <ol className="flex flex-wrap items-center gap-xs text-[13px] leading-[1.4] text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isCurrent =
            item.current === true || (isLast && item.current === undefined);
          const isLink = !isCurrent && Boolean(item.href);

          return (
            <li
              key={`${item.label}-${index}`}
              className="flex min-w-0 items-center gap-xs"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="inline-flex shrink-0 items-center text-control [&>svg]:h-4 [&>svg]:w-4"
                >
                  {separatorContent}
                </span>
              )}

              {isCurrent ? (
                <span
                  aria-current="page"
                  className="truncate font-semibold text-on-surface"
                >
                  {item.label}
                </span>
              ) : isLink ? (
                <Link
                  to={item.href}
                  className="truncate rounded-xs transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-control"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="truncate">{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
