import DevicesChart from "../../components/Charts/DevicesChart";
import {
  Monitor,
  Wifi,
  WifiOff,
  Bell,
  ShieldCheck,
  Activity,
  Gauge,
  ServerCrash,
} from "lucide-react";

import RecentAlerts from "../../components/Alerts/RecentAlerts";
import Header from "../../components/Header";
import StatCard from "../../components/StatCard";

import { devicesData } from "../../data/devicesData";
import { alertsData } from "../../data/alertsData";

export default function Dashboard() {
  const devices =
    JSON.parse(localStorage.getItem("devices")) ||
    devicesData;

  const totalDevices = devices.length;

  const onlineDevices = devices.filter(
    (device) => device.status === "online"
  ).length;

  const offlineDevices = devices.filter(
    (device) => device.status === "offline"
  ).length;

  const totalAlerts = alertsData.length;

  const availability =
    totalDevices > 0
      ? ((onlineDevices / totalDevices) * 100).toFixed(1)
      : 0;

  const criticalDevices = offlineDevices;

  const averagePing = 2.8;

  const networkHealth =
    availability >= 95
      ? "Excelente"
      : availability >= 80
      ? "Boa"
      : "Crítica";

  return (
    <div>
      <Header />

      {/* CARDS PRINCIPAIS */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Equipamentos"
          value={totalDevices}
          icon={Monitor}
        />

        <StatCard
          title="Online"
          value={onlineDevices}
          icon={Wifi}
        />

        <StatCard
          title="Offline"
          value={offlineDevices}
          icon={WifiOff}
        />

        <StatCard
          title="Alertas"
          value={totalAlerts}
          icon={Bell}
        />
      </div>

      {/* KPI PROFISSIONAIS */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mt-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <ShieldCheck
              size={22}
              className="text-green-400"
            />

            <h3 className="font-semibold">
              Disponibilidade
            </h3>
          </div>

          <p className="text-3xl font-bold text-green-400">
            {availability}%
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <ServerCrash
              size={22}
              className="text-red-400"
            />

            <h3 className="font-semibold">
              Dispositivos Críticos
            </h3>
          </div>

          <p className="text-3xl font-bold text-red-400">
            {criticalDevices}
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Gauge
              size={22}
              className="text-yellow-400"
            />

            <h3 className="font-semibold">
              Ping Médio
            </h3>
          </div>

          <p className="text-3xl font-bold text-yellow-400">
            {averagePing} ms
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Activity
              size={22}
              className="text-cyan-400"
            />

            <h3 className="font-semibold">
              Saúde da Rede
            </h3>
          </div>

          <p className="text-3xl font-bold text-cyan-400">
            {networkHealth}
          </p>
        </div>
      </div>

      {/* GRÁFICOS */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <DevicesChart
          onlineDevices={onlineDevices}
          offlineDevices={offlineDevices}
        />

        <RecentAlerts />
      </div>
    </div>
  );
}