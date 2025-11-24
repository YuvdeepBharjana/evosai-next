import DashboardSidebar from "./DashboardSidebar";

export function AppShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <DashboardSidebar />
      <div className="flex-1 flex flex-row min-w-0">
        {children}
      </div>
    </div>
  );
}

