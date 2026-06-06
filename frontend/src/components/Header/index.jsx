import { useState, useEffect, useRef } from "react";
import { Bell, Search, User, Settings, LogOut } from "lucide-react";

import { alertsData } from "../../data/alertsData";
import { devicesData } from "../../data/devicesData";

export default function Header({
  title = "Dashboard",
  subtitle = "Monitoramento da infraestrutura em tempo real.",
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const [showProfile, setShowProfile] = useState(false);

  const [showSearch, setShowSearch] = useState(false);

  const [search, setSearch] = useState("");

  const devices = (() => {
    try {
      return JSON.parse(localStorage.getItem("devices")) || devicesData;
    } catch {
      return devicesData;
    }
  })();

  const searchRef = useRef(null);
  const notificationsRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearch(false);
      }

      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredDevices =
    search.trim() === ""
      ? []
      : devices.filter(
          (device) =>
            device.hostname.toLowerCase().includes(search.toLowerCase()) ||
            device.ip.includes(search),
        );

  return (
    <header className="flex items-center justify-between mb-8 relative">
      <div>
        <h1 className="text-4xl font-bold">{title}</h1>

        <p className="text-slate-400 mt-2">{subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        {/* BUSCA */}
        <div className="relative" ref={searchRef}>
          <button
            onClick={() => {
              setShowSearch((prev) => !prev);
              setShowNotifications(false);
              setShowProfile(false);
            }}
            className="
      p-3
      rounded-xl
      bg-slate-900
      border
      border-slate-800
      hover:border-cyan-500
      transition
    "
          >
            <Search size={18} />
          </button>

          {showSearch && (
            <div
              className="
        absolute
        right-0
        mt-3
        w-96
        bg-slate-900
        border
        border-slate-800
        rounded-2xl
        p-4
        shadow-xl
        z-50
      "
            >
              <input
                type="text"
                placeholder="Buscar dispositivo..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="
          w-full
          bg-slate-800
          border
          border-slate-700
          rounded-xl
          px-4
          py-3
        "
              />

              <div className="mt-4 space-y-2">
                {filteredDevices.length === 0 ? (
                  <div className="text-center text-slate-400 py-4">
                    Digite para buscar dispositivos...
                  </div>
                ) : (
                  filteredDevices.slice(0, 5).map((device) => (
                    <div
                      key={device.id}
                      className="
          bg-slate-800
          border
          border-slate-700
          rounded-xl
          p-3
        "
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{device.hostname}</p>

                          <p className="text-sm text-slate-400">{device.ip}</p>
                        </div>

                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            device.status === "online"
                              ? "bg-green-500/10 text-green-400"
                              : "bg-red-500/10 text-red-400"
                          }`}
                        >
                          {device.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* ALERTAS */}
        <div className="relative" ref={notificationsRef}>
          <button
            onClick={() => {
              setShowNotifications((prev) => !prev);
              setShowSearch(false);
              setShowProfile(false);
            }}
            className="
      relative
      p-3
      rounded-xl
      bg-slate-900
      border
      border-slate-800
      hover:border-cyan-500
      transition
    "
          >
            <Bell size={18} />

            {alertsData.length > 0 && (
              <span
                className="
          absolute
          -top-1
          -right-1
          bg-red-500
          text-white
          text-xs
          font-bold
          w-5
          h-5
          rounded-full
          flex
          items-center
          justify-center
        "
              >
                {alertsData.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div
              className="
        absolute
        right-0
        mt-3
        w-80
        bg-slate-900
        border
        border-slate-800
        rounded-2xl
        p-4
        shadow-xl
        z-50
      "
            >
              <div className="flex justify-between mb-4">
                <h3 className="font-semibold">Alertas Recentes</h3>

                <span className="text-xs text-slate-400">
                  {alertsData.length} alertas
                </span>
              </div>

              <div className="space-y-3">
                {alertsData.slice(0, 5).map((alert) => (
                  <div
                    key={alert.id}
                    className="
              border-b
              border-slate-800
              pb-3
            "
                  >
                    <p className="font-medium">{alert.title}</p>

                    <p className="text-sm text-slate-400">{alert.device}</p>

                    <p className="text-xs text-slate-500 mt-1">{alert.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* PERFIL */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => {
              setShowProfile((prev) => !prev);
              setShowSearch(false);
              setShowNotifications(false);
            }}
            className="
              flex
              items-center
              gap-3
              bg-slate-900
              border
              border-slate-800
              rounded-xl
              px-4
              py-2
              hover:border-cyan-500
              transition
            "
          >
            <div
              className="
                w-8
                h-8
                rounded-full
                bg-cyan-500
                flex
                items-center
                justify-center
                font-bold
              "
            >
              R
            </div>

            <span>Renan</span>
          </button>

          {showProfile && (
            <div
              className="
                absolute
                right-0
                mt-3
                w-56
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                overflow-hidden
                shadow-xl
                z-50
              "
            >
              <button
                className="
                  w-full
                  flex
                  items-center
                  gap-3
                  p-4
                  hover:bg-slate-800
                "
              >
                <User size={18} />
                Meu Perfil
              </button>

              <button
                className="
                  w-full
                  flex
                  items-center
                  gap-3
                  p-4
                  hover:bg-slate-800
                "
              >
                <Settings size={18} />
                Configurações
              </button>

              <button
                className="
                  w-full
                  flex
                  items-center
                  gap-3
                  p-4
                  hover:bg-slate-800
                  text-red-400
                "
              >
                <LogOut size={18} />
                Sair
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
