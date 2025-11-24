export function CenterColumn({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 flex flex-col min-w-0">
      <div className="max-w-4xl mx-auto w-full px-6 py-6 space-y-4 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
