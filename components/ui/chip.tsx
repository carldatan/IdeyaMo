export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-rule bg-paper px-2 py-1 text-xs font-medium text-ink">
      {children}
    </span>
  );
}
