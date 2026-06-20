"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiChevronRight } from "react-icons/fi";

export default function Breadcrumb() {
  const pathname = usePathname();

  const paths = pathname.split("/").filter(Boolean);
  const breadcrumbs = paths[0] === "dashboard" ? paths.slice(1) : paths;
  return (
    <div className="flex items-center gap-2 text-sm">
      <Link href="/dashboard">Dashboard</Link>
      {breadcrumbs.map((path, index) => {
        const href = "/" + paths.slice(0, index + 1).join("/");

        const label = path
          .replace(/-/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase());

        const isLast = index === paths.length - 1;

        return (
          <div key={href} className="flex items-center gap-2">
            <FiChevronRight className="text-slate-400" />

            {isLast ? (
              <span className="font-medium text-slate-700">{label}</span>
            ) : (
              <Link href={href} className="text-slate-400 hover:text-slate-600">
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
