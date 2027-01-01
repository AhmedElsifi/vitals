const sizes = {
  small: {
    image: "h-10 w-10",
    text: "h-8 w-8 text-xs",
  },
  large: {
    image: "h-14 w-14",
    text: "h-10 w-10 text-sm",
  },
};

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Avatar({
  src,
  alt,
  name = "",
  size = "small",
  className = "",
  ...props
}) {
  const sizeClassName = sizes[size] ?? sizes.small;

  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? name}
        className={`shrink-0 rounded-sm object-contain ${sizeClassName.image} ${className}`}
        {...props}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={name || "Avatar"}
      className={`inline-flex shrink-0 items-center justify-center rounded-sm font-semibold ${
        size === "large"
          ? "bg-primary text-surface"
          : "bg-primary-soft text-primary"
      } ${sizeClassName.text} ${className}`}
      {...props}
    >
      {getInitials(name)}
    </span>
  );
}
