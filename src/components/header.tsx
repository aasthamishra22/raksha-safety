"use client";

import Link from "next/link";
import { Shield, ShieldAlert } from "lucide-react";
import { useAppContext } from "@/contexts/app-context";
import { cn } from "@/lib/utils";

export default function Header() {
  const { isEmergencyActive } = useAppContext();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">Raksha Guest</span>
        </Link>
        <div className="flex flex-1 items-center justify-end">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "h-3 w-3 rounded-full transition-colors",
                isEmergencyActive ? "bg-red-500" : "bg-green-500"
              )}
            />
            <span className="text-sm font-medium text-muted-foreground hidden sm:inline">
              {isEmergencyActive ? "Emergency Active" : "All Clear"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
