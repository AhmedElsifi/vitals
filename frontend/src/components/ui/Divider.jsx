export default function Divider({ className = "", ...props }) {
  return (
    <hr
      className={`w-full border-0 border-t border-line ${className}`}
      {...props}
    />
  );
}
