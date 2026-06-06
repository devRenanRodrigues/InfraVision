import { useState } from "react";
import {
  AlertTriangle,
  AlertCircle,
  Info,
} from "lucide-react";

import Header from "../../components/Header";
import { alertsData } from "../../data/alertsData";

export default function Alerts() {
  const [filter, setFilter] = useState("all");

  const filteredAlerts =
    filter === "all"
      ? alertsData
      : alertsData.filter(
          (alert) => alert.severity === filter
        );

  const criticalCount = alertsData.filter(
    (alert) => alert.severity === "critical"
  ).length;

  const warningCount = alertsData.filter(
    (alert) => alert.severity === "warning"
  ).length;

  const infoCount = alertsData.filter(
    (alert) => alert.severity === "info"
  ).length;

  const getIcon = (severity) => {
    switch (severity) {
      case "critical":
        return (
          <AlertCircle
            size={20}
            className="text-red-400"
          />
        );

      case "warning":
        return (
          <AlertTriangle
            size={20}
            className="text-yellow-400"
          />
        );

      default:
        return (
          <Info
            size={20}
            className="text-cyan-400"
          />
        );
    }
  };

  return (
    <div>
      <Header
        title="Alerts"
        subtitle="Monitoramento de eventos e incidentes"
      />

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400 text-sm">
            Critical
          </p>

          <h2 className="text-3xl font-bold text-red-400 mt-2">
            {criticalCount}
          </h2>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400 text-sm">
            Warning
          </p>

          <h2 className="text-3xl font-bold text-yellow-400 mt-2">
            {warningCount}
          </h2>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400 text-sm">
            Info
          </p>

          <h2 className="text-3xl font-bold text-cyan-400 mt-2">
            {infoCount}
          </h2>
        </div>
      </div>

      {/* FILTROS */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={() => setFilter("all")}
          className="bg-slate-800 px-4 py-2 rounded-xl"
        >
          Todos
        </button>

        <button
          onClick={() => setFilter("critical")}
          className="bg-red-500/10 text-red-400 px-4 py-2 rounded-xl"
        >
          Critical
        </button>

        <button
          onClick={() => setFilter("warning")}
          className="bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-xl"
        >
          Warning
        </button>

        <button
          onClick={() => setFilter("info")}
          className="bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-xl"
        >
          Info
        </button>
      </div>

      {/* ALERTAS */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <div
            key={alert.id}
            className="
              bg-slate-900
              border
              border-slate-800
              rounded-2xl
              p-5
            "
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                {getIcon(alert.severity)}

                <div>
                  <h3 className="font-semibold">
                    {alert.title}
                  </h3>

                  <p className="text-slate-400 text-sm">
                    {alert.device}
                  </p>
                </div>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  alert.severity === "critical"
                    ? "bg-red-500/10 text-red-400"
                    : alert.severity === "warning"
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "bg-cyan-500/10 text-cyan-400"
                }`}
              >
                {alert.severity}
              </span>
            </div>

            <p className="text-slate-500 text-sm mt-4">
              {alert.time}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}