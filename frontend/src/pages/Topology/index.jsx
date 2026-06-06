import Header from "../../components/Header";

import {
  Globe,
  Shield,
  Network,
  Server,
  Printer,
  Camera,
  Monitor,
} from "lucide-react";

import { devicesData } from "../../data/devicesData";

function Node({ icon: Icon, title, color }) {
  return (
    <div
      className="
        bg-slate-900
        border
        border-slate-800
        rounded-2xl
        p-4
        flex
        items-center
        gap-3
        min-w-56
      "
    >
      <Icon
        size={22}
        className={color}
      />

      <span className="font-medium">
        {title}
      </span>
    </div>
  );
}

export default function Topology() {
  const devices =
    JSON.parse(localStorage.getItem("devices")) ||
    devicesData;

  const getIcon = (device) => {
    const system = device.system?.toLowerCase();

    if (system?.includes("server")) return Server;

    if (system?.includes("lexmark"))
      return Printer;

    if (system?.includes("hikvision"))
      return Camera;

    if (system?.includes("cisco"))
      return Network;

    return Monitor;
  };

  const getColor = (status) => {
    return status === "online"
      ? "text-green-400"
      : "text-red-400";
  };

  return (
    <div>
      <Header
        title="Topology"
        subtitle="Mapa lógico da infraestrutura"
      />

      <div className="flex flex-col items-center gap-4">
        <Node
          icon={Globe}
          title="Internet"
          color="text-cyan-400"
        />

        <div className="h-8 w-px bg-slate-600" />

        <Node
          icon={Shield}
          title="Firewall"
          color="text-red-400"
        />

        <div className="h-8 w-px bg-slate-600" />

        <Node
          icon={Network}
          title="Core Switch"
          color="text-yellow-400"
        />

        <div className="h-8 w-px bg-slate-600" />

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {devices.map((device) => {
            const Icon = getIcon(device);

            return (
              <Node
                key={device.id}
                icon={Icon}
                title={device.hostname}
                color={getColor(device.status)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}