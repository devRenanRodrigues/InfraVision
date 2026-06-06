import { AlertTriangle } from "lucide-react";

export default function RecentAlerts() {
  const alerts = [
    "Impressora Fiscal Offline",
    "CPU do Servidor acima de 90%",
    "Switch Sala 03 sem resposta",
    "Backup não executado",
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-full">
      <h2 className="text-xl font-semibold mb-6">
        Alertas Recentes
      </h2>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-800"
          >
            <AlertTriangle
              size={18}
              className="text-yellow-400"
            />

            <span className="text-slate-300">
              {alert}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}