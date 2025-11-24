"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Logo from "@/components/ui/Logo";

const navItems = [
  { label: "Dashboard", href: "/app" },
  { label: "Vision", href: "/vision" },
  { label: "30-Day Experiment", href: "/experiment" },
  { label: "Settings", href: "/app/settings" },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-gray-200 bg-white p-6">
      <Link href="/" className="mb-8 flex items-center group">
        <Logo variant="icon" size="md" className="group-hover:scale-105 transition-transform duration-200" />
      </Link>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              pathname === item.href
                ? "bg-primary text-primary-foreground"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Card className="mt-auto p-4 bg-gray-50 border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
            O
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">Operator</p>
            <Badge variant="secondary" className="mt-1 text-xs">
              Founding Cohort
            </Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}

