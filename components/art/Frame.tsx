export function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      width="100%"
      height="100%"
    >
      {children}
    </svg>
  );
}
