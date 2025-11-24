export function RightPanel({ children }: { children: React.ReactNode }) {
  return (
    <aside className="hidden xl:flex w-80 flex-col gap-4 border-l border-border px-4 py-6 bg-background/60 overflow-y-auto">
      {children}
    </aside>
  );
}

