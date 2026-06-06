import { Eye, Pencil, Trash2 } from "lucide-react";

export default function DeviceTable({
  devices,
  onSelectDevice,
  onDeleteDevice,
  onEditDevice,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-800">
            <th className="text-left p-4">Hostname</th>

            <th className="text-left p-4">IP</th>

            <th className="text-left p-4">Status</th>

            <th className="text-left p-4">Ações</th>
          </tr>
        </thead>

        <tbody>
          {devices.map((device) => (
            <tr
              key={device.id}
              onClick={() => onSelectDevice(device)}
              className="
                border-b
                border-slate-800
                hover:bg-slate-800/50
                cursor-pointer
                transition
              "
            >
              <td className="p-4 font-medium">
                {device.hostname}
              </td>

              <td className="p-4 text-slate-400">
                {device.ip}
              </td>

              <td className="p-4">
                <span
                  className={`
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    font-medium
                    ${
                      device.status === "online"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }
                  `}
                >
                  {device.status}
                </span>
              </td>

              <td className="p-4">
                <div className="flex items-center gap-4">
                  {/* Visualizar */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectDevice(device);
                    }}
                    className="
                      text-cyan-400
                      hover:text-cyan-300
                      transition
                    "
                    title="Visualizar"
                  >
                    <Eye size={18} />
                  </button>

                  {/* Editar */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditDevice(device);
                    }}
                    className="
                      text-yellow-400
                      hover:text-yellow-300
                      transition
                    "
                    title="Editar"
                  >
                    <Pencil size={18} />
                  </button>

                  {/* Excluir */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteDevice(device.id);
                    }}
                    className="
                      text-red-400
                      hover:text-red-300
                      transition
                    "
                    title="Excluir"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}