import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { devicesData } from "../../data/devicesData";

export default function DevicesChart() {
  const devices =
    JSON.parse(localStorage.getItem("devices")) ||
    devicesData;

  const online = devices.filter(
    (device) => device.status === "online",
  ).length;

  const offline = devices.filter(
    (device) => device.status === "offline",
  ).length;

  const total = devices.length;

  const data = [
    { name: "Online", value: online },
    { name: "Offline", value: offline },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
      <h2 className="text-xl font-semibold mb-6">
        Status dos Dispositivos
      </h2>

      <div className="relative h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={130}
              innerRadius={85}
              paddingAngle={4}
            >
              <Cell fill="#22c55e" />
              <Cell fill="#ef4444" />
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* Centro do gráfico */}
        <div
          className="
            absolute
            inset-0
            flex
            flex-col
            items-center
            justify-center
            pointer-events-none
          "
        >
          <span className="text-5xl font-bold text-white">
            {total}
          </span>

          <span className="text-slate-400 text-sm">
            Dispositivos
          </span>
        </div>
      </div>

      {/* Legenda personalizada */}
      <div className="flex justify-center gap-8 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-slate-300">
            Online ({online})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-slate-300">
            Offline ({offline})
          </span>
        </div>
      </div>
    </div>
  );
}