"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  Zap,
  ChevronLeft,
} from "lucide-react";

import * as Icons from "lucide-react";

import { useState, useMemo, useCallback } from "react";
import { Tooltip } from "@mui/material";
import Zoom from "@mui/material/Zoom";
import { AuthAPI, SidebarAPI } from "@/lib/api/api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// const NAV_ITEMS = [
//     {
//         name: "Dashboard",
//         href: "/dashboard",
//         icon: LayoutDashboard,
//     },
//     {
//         name: "Users",
//         icon: Users,
//         children: [
//             { name: "All Users", href: "/users" },
//             { name: "Admins", href: "/users/admins" },
//             { name: "Roles", href: "/users/roles" },
//         ],
//     },
//     {
//         name: "Settings",
//         icon: Settings,
//         children: [
//             { name: "Profile", href: "/settings/profile" },
//             { name: "Security", href: "/settings/security" },
//         ],
//     },
// ];

// Animation constants for consistency
const ANIMATION_DURATION = 1000;
const COLLAPSED_WIDTH = "95px";
const EXPANDED_WIDTH = "300px";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState(null);
  const isChildActive = (children = []) =>
    children.some((c) => pathname.startsWith(c.href));
  const [hoveredMenu, setHoveredMenu] = useState(null);

  const [sidebarItems, setSidebarItems] = useState([]);

  useEffect(() => {
    getSidebarItems();
  }, []);

  const getSidebarItems = async () => {
    try {
      const data = await SidebarAPI.getSidebarItems();

      if (data.success) {
        setSidebarItems(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch sidebar items:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await AuthAPI.logout();
      router.replace("/login");
      toast.success("Logged out successfully");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  // Memoized toggle function
  const toggleSidebar = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  // Check if item is active with support for nested routes
  const isActive = useCallback(
    (href) => {
      if (href === "/dashboard") {
        return pathname === href;
      }
      return pathname.startsWith(href);
    },
    [pathname]
  );

  // Memoized sidebar width
  const sidebarWidth = useMemo(() => {
    return isOpen ? EXPANDED_WIDTH : COLLAPSED_WIDTH;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) setOpenMenu(null);
  }, [isOpen]);

  return (
    <aside
      className="relative z-40 overflow-visible"
      style={{
        width: sidebarWidth,
        transition: `width ${ANIMATION_DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Main navigation"
    >
      {/* Glass effect layers */}
      <div className="absolute inset-0 rounded-r-3xl bg-white/[0.06] backdrop-blur-[28px] border-r border-white/10" />
      <div className="absolute inset-0 rounded-r-3xl bg-gradient-to-b from-cyan-500/10 via-transparent to-purple-500/10" />
      <div className="absolute inset-0 rounded-r-3xl shadow-[inset_1px_0_0_rgba(255,255,255,0.06)]" />

      {/* Main content */}
      <div className="relative z-10 flex h-full flex-col px-4 py-5">
        {/* Logo section */}
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <div
                className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-500 blur-xl opacity-90"
                aria-hidden="true"
              />
              <div className="relative rounded-2xl bg-slate-950/80 border border-white/10 p-3 backdrop-blur-xl">
                <Tooltip
                  title="Toggle Sidebar"
                  placement="right"
                  arrow
                  TransitionComponent={Zoom}
                >
                  <span>
                    <Zap
                      onClick={toggleSidebar}
                      className="h-5 w-5 text-cyan-300 cursor-pointer"
                      fill="currentColor"
                      aria-label="Toggle Sidebar"
                    />
                  </span>
                </Tooltip>
              </div>
            </div>

            {/* Animated text container */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "opacity-100 max-w-[200px]" : "opacity-0 max-w-0"
              }`}
            >
              <h1 className="text-lg font-bold text-white tracking-wide truncate">
                GlassCRM
              </h1>
              <p className="text-xs text-white/40 truncate">Pro Max</p>
            </div>
          </div>

          {/* Toggle button */}
          {isOpen && (
            <button
              onClick={toggleSidebar}
              className="shrink-0 rounded-xl bg-white/5 border border-white/10 p-2 hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
              aria-expanded={isOpen}
            >
              <ChevronLeft
                size={18}
                className={`text-white/60 transition-transform duration-300 ${
                  !isOpen && "rotate-180 hidden"
                }`}
                aria-hidden="true"
              />
            </button>
          )}
        </div>

        {/* Navigation items */}
        <nav className="flex-1 space-y-2">
          {sidebarItems.map((item) => {
            // const Icon = item.icon;
            const Icon = Icons[item.icon] || LayoutDashboard;
            // console.log(Icon);

            const hasChildren = item.children && item.children.length > 0;

            const active = item.href
              ? isActive(item.href)
              : isChildActive(item.children);

            // const isExpanded = isOpen && (openMenu === item.name || active);
            const isExpanded = isOpen && openMenu === item.name;

            return (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => !isOpen && setHoveredMenu(item.name)}
                onMouseLeave={() => setHoveredMenu(null)}
              >
                {/* ===== Parent Item ===== */}
                <button
                  onClick={() => {
                    // Sidebar closed
                    if (!isOpen) {
                      // If item has href (Dashboard), allow navigation
                      if (item.href) {
                        router.push(item.href);
                      }
                      return;
                    }

                    // Sidebar open
                    if (hasChildren) {
                      setOpenMenu(isExpanded ? null : item.name);
                    } else if (item.href) {
                      setOpenMenu(null);
                      router.push(item.href);
                    }
                  }}
                  className={`
  relative flex w-full items-center gap-3 rounded-2xl px-3 py-3
  transition-all duration-300
  ${active ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10"}
  ${!isOpen && hasChildren ? "cursor-default" : "cursor-pointer"}
`}
                >
                  <div
                    className="
  rounded-xl p-2.5
  bg-white/5
  group-hover:bg-cyan-500/20
  transition-colors
"
                  >
                    <Icon size={18} />
                  </div>

                  <span
                    className={`transition-all duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0 w-0"
                    }`}
                  >
                    {item.name}
                  </span>

                  {hasChildren && isOpen && (
                    <ChevronLeft
                      size={16}
                      className={`ml-auto transition-transform ${
                        isExpanded ? "-rotate-90" : "rotate-0"
                      }`}
                    />
                  )}
                </button>

                {/* ===== Submenu ===== */}
                {hasChildren && isExpanded && (
                  <div
                    className={`ml-12 mt-1 space-y-1 overflow-hidden transition-all`}
                  >
                    {item.children.map((child) => {
                      const childActive = pathname.startsWith(child.href);

                      return (
                        <Link
                          key={child.name}
                          href={child.href}
                          onClick={() => {
                            setOpenMenu(null); // ✅ CLOSE submenu
                          }}
                          className={`
                    block rounded-xl px-4 py-2 text-sm
                    transition-colors
                    ${
                      childActive
                        ? "bg-cyan-500/20 text-cyan-300"
                        : "text-white/60 hover:bg-white/10"
                    }
                  `}
                        >
                          {child.name}
                        </Link>
                      );
                    })}
                  </div>
                )}

                {!isOpen && hasChildren && hoveredMenu === item.name && (
                  <div
                    className="
      absolute left-full top-1/2 -translate-y-1/2 ml-4
      w-48
      rounded-2xl
      bg-gradient-to-b from-slate-900/95 to-slate-950/95
      backdrop-blur-2xl
      border border-white/10
      shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]
      z-[9999]
      py-3
      animate-in fade-in zoom-in-95
    "
                  >
                    {/* Header */}
                    <div className="px-4 pb-2 text-[11px] tracking-wider font-semibold text-white/40 uppercase">
                      {item.name}
                    </div>

                    {/* Items */}
                    <div className="space-y-1 px-2">
                      {item.children.map((child) => {
                        const childActive = pathname.startsWith(child.href);

                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`
              group flex items-center gap-3
              rounded-xl px-3 py-2.5 text-sm
              transition-all duration-200
              ${
                childActive
                  ? "bg-cyan-500/20 text-cyan-300 shadow-[0_0_100px_rgba(30,211,238,0.35)]"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }
            `}
                          >
                            {/* Dot indicator */}
                            <span
                              className={`
                h-1.5 w-1.5 rounded-full
                ${
                  childActive
                    ? "bg-cyan-400"
                    : "bg-white/30 group-hover:bg-white/60"
                }
              `}
                            />

                            <span className="whitespace-nowrap">
                              {child.name}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {!isOpen &&
                  !hasChildren &&
                  hoveredMenu === item.name &&
                  item.href && (
                    <div
                      className="
      absolute left-full top-1/2 -translate-y-1/2 ml-4
      w-48
      rounded-2xl
      bg-gradient-to-b from-slate-900/95 to-slate-950/95
      backdrop-blur-2xl
      border border-white/10
      shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]
      z-[9999]
      py-3
      animate-in fade-in zoom-in-95
    "
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(item.href);
                      }}
                    >
                      {/* Header (same style as others) */}
                      <div className="px-4 pb-2 text-[11px] tracking-wider font-semibold text-white/40 uppercase">
                        {item.name}
                      </div>

                      {/* Single submenu-style item */}
                      <div className="space-y-1 px-2">
                        <div
                          className={`
          group flex items-center gap-3
          rounded-xl px-3 py-2.5 text-sm
          transition-all duration-200
          ${
            active
              ? "bg-cyan-500/20 text-cyan-300 shadow-[0_0_100px_rgba(34,211,238,0.35)]"
              : "text-white/70 hover:bg-white/10 hover:text-white"
          }
        `}
                        >
                          {/* Dot indicator (same as submenu) */}
                          <span
                            className={`
            h-1.5 w-1.5 rounded-full
            ${active ? "bg-cyan-400" : "bg-white/30 group-hover:bg-white/60"}
          `}
                          />
                          <span className="whitespace-nowrap">{item.name}</span>
                        </div>
                      </div>
                    </div>
                  )}
              </div>
            );
          })}
        </nav>

        {/* Logout button */}
        <div className="mt-auto pt-4 border-t border-white/10">
          <div
            onClick={handleLogout}
            className={
              "group flex items-center gap-3 rounded-2xl px-3 py-3 text-white/70 hover:text-red-300 hover:bg-red-500/20 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/50"
            }
            aria-label="Logout"
          >
            <Tooltip
              title={!isOpen ? "Logout" : ""}
              placement="right"
              arrow
              TransitionComponent={Zoom}
            >
              <div className="rounded-xl bg-white/5 p-2.5 group-hover:bg-red-500/20 transition-colors">
                <LogOut size={18} aria-hidden="true" />
              </div>
            </Tooltip>

            <span
              className={`
                font-medium transition-all duration-300 whitespace-nowrap
                ${
                  isOpen
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-4 pointer-events-none"
                }
              `}
            >
              Logout
            </span>

            {/* Tooltip for collapsed state
                        {!isOpen && isHovered && (
                            <div className="absolute left-full ml-2 px-3 py-2 bg-slate-900/95 backdrop-blur-sm rounded-lg border border-white/10 text-sm text-white whitespace-nowrap z-50 shadow-xl">
                                Logout
                                <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-t-transparent border-b-transparent border-r-slate-900/95" />
                            </div>
                        )} */}
          </div>
        </div>
      </div>
    </aside>
  );
}
