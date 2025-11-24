export function LeftColumn({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 flex flex-row min-w-0 max-w-4xl border-r border-gray-200">
      {/* Chat history sidebar will be added by ChatPanel */}
      <div className="w-full h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}

