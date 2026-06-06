import { useState, useEffect } from "react";
import { Server, Globe, Activity, Cpu, MapPin } from "lucide-react";

import Header from "../../components/Header";
import DeviceTable from "../../components/DeviceTable";
import { devicesData } from "../../data/devicesData";

import Papa from "papaparse";
import jsPDF from "jspdf";

export default function Devices() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [hostname, setHostname] = useState("");
  const [ip, setIp] = useState("");
  const [status, setStatus] = useState("online");

  const [system, setSystem] = useState("");
  const [ping, setPing] = useState("");
  const [location, setLocation] = useState("");

  const [devices, setDevices] = useState(() => {
    const savedDevices = localStorage.getItem("devices");

    return savedDevices ? JSON.parse(savedDevices) : devicesData;
  });

  useEffect(() => {
    localStorage.setItem("devices", JSON.stringify(devices));
  }, [devices]);

  const addDevice = () => {
    if (!hostname || !ip) return;

    const newDevice = {
      id: Date.now(),
      hostname,
      ip,
      status,
      system,
      ping,
      location,
    };

    setDevices([...devices, newDevice]);

    setHostname("");
    setIp("");
    setStatus("online");
    setSystem("");
    setPing("");
    setLocation("");
  };

  const cancelEdit = () => {
    setEditingId(null);

    setHostname("");
    setIp("");
    setStatus("online");
    setSystem("");
    setPing("");
    setLocation("");
  };

  const exportCSV = () => {
    const csv = Papa.unparse(devices);

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "devices.csv";

    link.click();

    URL.revokeObjectURL(url);
  };

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("InfraVision - Relatório de Infraestrutura", 10, 15);

    doc.setFontSize(12);
    doc.text(`Gerado em: ${new Date().toLocaleString()}`, 10, 25);

    doc.text(`Total de dispositivos: ${devices.length}`, 10, 35);

    doc.text(`Online: ${onlineCount}`, 10, 42);

    doc.text(`Offline: ${offlineCount}`, 10, 49);

    let y = 65;

    devices.forEach((device) => {
      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(12);

      doc.text(`Hostname: ${device.hostname}`, 10, y);

      doc.text(`IP: ${device.ip}`, 10, y + 7);

      doc.text(`Status: ${device.status}`, 10, y + 14);

      doc.text(`Sistema: ${device.system}`, 10, y + 21);

      doc.text(`Localização: ${device.location}`, 10, y + 28);

      y += 42;
    });

    doc.save("infra-report.pdf");
  };

  const deleteDevice = (id) => {
    const device = devices.find((device) => device.id === id);

    if (!window.confirm(`Deseja excluir ${device.hostname}?`)) {
      return;
    }

    const updatedDevices = devices.filter((device) => device.id !== id);

    setDevices(updatedDevices);

    if (selectedDevice?.id === id) {
      setSelectedDevice(null);
    }
  };

  const startEditDevice = (device) => {
    setEditingId(device.id);

    setHostname(device.hostname);
    setIp(device.ip);
    setStatus(device.status);

    setSystem(device.system);
    setPing(device.ping);
    setLocation(device.location);
  };

  const updateDevice = () => {
    const updatedDevices = devices.map((device) =>
      device.id === editingId
        ? {
            ...device,
            hostname,
            ip,
            status,
            system,
            ping,
            location,
          }
        : device,
    );

    setDevices(updatedDevices);

    if (selectedDevice?.id === editingId) {
      const updatedDevice = updatedDevices.find(
        (device) => device.id === editingId,
      );

      setSelectedDevice(updatedDevice);
    }

    setEditingId(null);

    setHostname("");
    setIp("");
    setStatus("online");
    setSystem("");
    setPing("");
    setLocation("");
  };

  const filteredDevices = devices.filter((device) => {
    const matchesSearch = device.hostname
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ? true : device.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const onlineCount = devices.filter(
    (device) => device.status === "online",
  ).length;

  const offlineCount = devices.filter(
    (device) => device.status === "offline",
  ).length;

  return (
    <div>
      <Header
        title="Devices"
        subtitle="Gerenciamento de dispositivos da rede"
      />

      {/* FORMULÁRIO */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">
          {editingId ? "Editar Dispositivo" : "Adicionar Dispositivo"}
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Hostname"
            value={hostname}
            onChange={(e) => setHostname(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3"
          />

          <input
            type="text"
            placeholder="IP"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3"
          >
            <option value="online">Online</option>
            <option value="offline">Offline</option>
          </select>

          <input
            type="text"
            placeholder="Sistema"
            value={system}
            onChange={(e) => setSystem(e.target.value)}
            className="
    bg-slate-800
    border
    border-slate-700
    rounded-xl
    px-4
    py-3
  "
          />

          <input
            type="text"
            placeholder="Ping"
            value={ping}
            onChange={(e) => setPing(e.target.value)}
            className="
    bg-slate-800
    border
    border-slate-700
    rounded-xl
    px-4
    py-3
  "
          />

          <input
            type="text"
            placeholder="Localização"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="
    bg-slate-800
    border
    border-slate-700
    rounded-xl
    px-4
    py-3
  "
          />

          <div className="md:col-span-3 flex gap-4">
            <button
              onClick={editingId ? updateDevice : addDevice}
              className="
      flex-1
      bg-cyan-500
      hover:bg-cyan-600
      rounded-xl
      font-semibold
      py-3
      transition
    "
            >
              {editingId ? "Salvar Alterações" : "Adicionar Dispositivo"}
            </button>

            {editingId && (
              <button
                onClick={cancelEdit}
                className="
        px-6
        bg-slate-700
        hover:bg-slate-600
        rounded-xl
        font-semibold
        py-3
        transition
      "
              >
                Cancelar
              </button>
            )}
          </div>
        </div>
      </div>

      {/* BUSCA E ESTATÍSTICAS */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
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
            outline-none
            focus:border-cyan-500
          "
        />

        <div className="flex gap-3 mt-4 flex-wrap">
          <button
            onClick={() => setStatusFilter("all")}
            className={`
      px-4 py-2 rounded-xl transition
      ${statusFilter === "all" ? "bg-cyan-500 text-white" : "bg-slate-800"}
    `}
          >
            Todos
          </button>

          <button
            onClick={() => setStatusFilter("online")}
            className={`
      px-4 py-2 rounded-xl transition
      ${
        statusFilter === "online"
          ? "bg-green-500 text-white"
          : "bg-green-500/10 text-green-400"
      }
    `}
          >
            Online
          </button>

          <button
            onClick={() => setStatusFilter("offline")}
            className={`
      px-4 py-2 rounded-xl transition
      ${
        statusFilter === "offline"
          ? "bg-red-500 text-white"
          : "bg-red-500/10 text-red-400"
      }
    `}
          >
            Offline
          </button>
        </div>

        <div className="mt-4 flex gap-4">
          <button
            onClick={exportCSV}
            className="
      bg-green-500
      hover:bg-green-600
      px-5
      py-3
      rounded-xl
      font-semibold
      transition
    "
          >
            Exportar CSV
          </button>

          <button
            onClick={exportPDF}
            className="
    bg-red-500
    hover:bg-red-600
    px-5
    py-3
    rounded-xl
    font-semibold
    transition
  "
          >
            Exportar PDF
          </button>
        </div>

        <div className="flex gap-6 mt-4 text-sm">
          <span>Total: {devices.length}</span>

          <span className="text-green-400">Online: {onlineCount}</span>

          <span className="text-red-400">Offline: {offlineCount}</span>
        </div>
      </div>

      {/* TABELA */}
      <DeviceTable
        devices={filteredDevices}
        onSelectDevice={setSelectedDevice}
        onDeleteDevice={deleteDevice}
        onEditDevice={startEditDevice}
      />

      {/* DETALHES */}
      {selectedDevice && (
        <div className="mt-6 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-8">
            <Server size={28} className="text-cyan-400" />

            <h2 className="text-2xl font-bold">{selectedDevice.hostname}</h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Globe size={18} className="text-cyan-400" />

                <div>
                  <p className="text-slate-400 text-sm">Endereço IP</p>

                  <p className="font-medium">{selectedDevice.ip}</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Activity
                  size={18}
                  className={
                    selectedDevice.status === "online"
                      ? "text-green-400"
                      : "text-red-400"
                  }
                />

                <div>
                  <p className="text-slate-400">Status</p>

                  <span
                    className={`
      px-3 py-1 rounded-full text-sm font-medium
      ${
        selectedDevice.status === "online"
          ? "bg-green-500/10 text-green-400"
          : "bg-red-500/10 text-red-400"
      }
    `}
                  >
                    {selectedDevice.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Cpu size={18} className="text-cyan-400" />

                <div>
                  <p className="text-slate-400 text-sm">Sistema</p>

                  <p className="font-medium">{selectedDevice.system}</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <Activity size={18} className="text-yellow-400" />

                <div>
                  <p className="text-slate-400 text-sm">Ping</p>

                  <p className="font-medium">{selectedDevice.ping}</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-red-400" />

                <div>
                  <p className="text-slate-400 text-sm">Localização</p>

                  <p className="font-medium">{selectedDevice.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
