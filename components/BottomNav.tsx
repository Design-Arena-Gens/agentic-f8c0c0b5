"use client";

import {
  Activity,
  CalendarCheck2,
  Home,
  NotebookPen,
  UserRound
} from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";

const navItems = [
  { id: "home", label: "Pulse", href: "/", icon: Home },
  { id: "plan", label: "Plan", href: "#plan", icon: CalendarCheck2 },
  { id: "coach", label: "Coach", href: "#coach", icon: Activity },
  { id: "journal", label: "Journal", href: "#journal", icon: NotebookPen },
  { id: "profile", label: "You", href: "#profile", icon: UserRound }
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-4 z-40 mx-auto flex max-w-md items-center justify-around rounded-3xl border border-white/10 bg-gradient-to-r from-primary-900/80 via-primary-900/60 to-primary-900/80 px-2 py-2 shadow-2xl">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.id}
            href={item.href}
            className={clsx(
              "flex flex-col items-center gap-1 rounded-2xl px-3 py-2 text-xs transition",
              isActive
                ? "bg-white/10 text-white"
                : "text-white/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <Icon className={clsx("h-5 w-5", isActive ? "scale-110" : "scale-95")}></Icon>
            <span className="font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
