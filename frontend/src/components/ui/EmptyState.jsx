export default function EmptyState({
  icon,
  title = "",
  description = "",
  action,
  className = "",
}) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-md rounded-md border border-dashed border-line bg-neutral px-lg py-xl text-center ${className}`}
    >
      {icon && (
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary [&>svg]:h-6 [&>svg]:w-6">
          {icon}
        </span>
      )}

      {(title || description) && (
        <div className="flex flex-col items-center gap-xs">
          {title && (
            <h3 className="text-body font-semibold text-on-surface">{title}</h3>
          )}
          {description && (
            <p className="max-w-60 text-[14px] text-muted">{description}</p>
          )}
        </div>
      )}

      {action && <div>{action}</div>}
    </div>
  );
}
