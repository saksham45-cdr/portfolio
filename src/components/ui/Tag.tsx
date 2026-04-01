interface TagProps {
  children: React.ReactNode;
}

export default function Tag({ children }: TagProps) {
  return (
    <span className="rounded-sm border border-[var(--border)] px-2 py-1 text-xs tracking-wide text-[var(--text-secondary)]">
      {children}
    </span>
  );
}
