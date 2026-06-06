import {
  LayoutDashboard,
  Monitor,
  Bell,
  Network,
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      title: "Devices",
      icon: Monitor,
      path: "/devices",
    },
    {
      title: "Alerts",
      icon: Bell,
      path: "/alerts",
    },
    {
      title: "Topology",
      icon: Network,
      path: "/topology",
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6">
      <h1 className="text-2xl font-bold text-cyan-400 mb-10">
        InfraVision
      </h1>

      <nav className="space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `
                w-full
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-xl
                transition
                ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }
              `
              }
            >
              <Icon size={20} />
              {item.title}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}