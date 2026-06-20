"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiPackage,
  FiClock,
  FiThermometer,
  FiTruck,
  FiFileText,
  FiBell,
  FiSearch,
  FiChevronRight,
  FiUser,
  FiStar,
} from "react-icons/fi";

import Logo from "@/public/logo.png";
import Image from "next/image";
import { PiStarFourThin } from "react-icons/pi";
import Breadcrumb from "./Breadcrumb";

export default function Sidebar() {
  const pathname = usePathname();

  const menus = [
    {
      name: "Dashboard",
      icon: FiGrid,
      href: "/dashboard",
    },
    {
      name: "Inventory",
      icon: FiPackage,
      href: "/inventory",
    },
    {
      name: "Batches / Expiry",
      icon: FiClock,
      href: "/batches",
    },
    {
      name: "Cold Chain",
      icon: FiThermometer,
      href: "/cold-chain",
    },
    {
      name: "Shipment",
      icon: FiTruck,
      href: "/shipment",
    },
    {
      name: "Compliance",
      icon: FiFileText,
      href: "/compliance",
    },
    {
      name: "AI insights",
      icon: PiStarFourThin,
      href: "/ai-insights",
    },
    {
      name: "Notification",
      icon: FiBell,
      href: "/notification",
    },
  ];

  return (
    <>
      <aside className="w-64 min-h-screen bg-indigo-950 flex flex-col z-20  h-screen sticky top-0 left-0">
        {/* Logo */}
        <div className="border-b border-indigo-800 px-8  flex items-center">
          <Image src={Logo} alt="logo" width={80} height={80} loading="eager" />
          <h1 className="text-2xl font-bold text-white">
            Nusa<span className="text-emerald-400">Chain</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menus.map((menu) => {
              const Icon = menu.icon;
              const isActive = pathname === menu.href;

              return (
                <li key={menu.name}>
                  <Link
                    href={menu.href}
                    className={`flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-200 ${
                      isActive
                        ? "bg-emerald-500 text-white"
                        : "text-slate-300 hover:bg-indigo-900 hover:text-white"
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{menu.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-indigo-800 p-4">
          <p className="text-center text-xs text-slate-400">© 2026 NusaChain</p>
        </div>
      </aside>
      <div className="fixed top-0 left-64 right-0 h-20 bg-white border-b border-slate-200 z-10">
        <div className="h-full px-8 flex items-center justify-between">
          {/* Breadcrumb */}
          <Breadcrumb />

          {/* Search */}
          <div className="flex-1 max-w-lg mx-10">
            <div className="relative">
              <FiSearch
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search inventory, batches, shipments..."
                className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* User */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="h-10 w-10 rounded-full bg-emerald-500 flex items-center justify-center text-white">
              <FiUser size={18} />
            </div>

            <div className="hidden md:block">
              <p className="font-semibold text-slate-800">Tuan</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
