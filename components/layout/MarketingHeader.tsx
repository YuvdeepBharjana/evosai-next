import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/Logo";

export default function MarketingHeader() {
  return (
    <header className="border-b border-gray-200/60 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 group">
            <Logo variant="full" size="lg" className="group-hover:scale-105 transition-transform duration-200" />
          </Link>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/vision" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Vision
            </Link>
            <Link href="/auth">
              <Button variant="outline" size="sm">Sign In</Button>
            </Link>
            <Link href="/auth">
              <Button size="sm">Start Experiment</Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

