export default function Card({ children, className = "", ...props }) {
  return (
    <div
      className={`flex w-full flex-col items-start gap-md rounded-md border border-line bg-surface ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
