"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShieldAlert, Users, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/sos", label: "SOS", icon: ShieldAlert },
  { href: "/contacts", label: "Contacts", icon: Users },
  { href: "/services", label: "Services", icon: Briefcase },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="grid h-16 grid-cols-4 max-w-lg mx-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            (href === "/" && pathname === href) ||
            (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={label}
              href={href}
              className="flex flex-col items-center justify-center gap-1 text-sm font-medium"
            >
              <Icon
                className={cn(
                  "h-6 w-6",
                  isActive ? "text-primary" : "text-muted-foreground",
                  href === "/sos" && "text-red-500"
                )}
              />
              <span
                className={cn(
                  "text-xs",
                  isActive ? "text-primary font-bold" : "text-muted-foreground",
                   href === "/sos" && "text-red-500 font-bold"
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
