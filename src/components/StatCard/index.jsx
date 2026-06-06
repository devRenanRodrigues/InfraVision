import { motion } from "framer-motion";

export default function StatCard({ title, value, icon: Icon }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="
       bg-slate-900/80
        backdrop-blur-sm
        hover:border-cyan-500/30
        border-slate-800
        rounded-2xl
        p-6
      "
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400 text-sm">{title}</p>

          <h2 className="text-3xl font-bold mt-2">{value}</h2>
        </div>

        <div className="bg-cyan-500/10 p-3 rounded-xl">
          <Icon className="text-cyan-400" />
        </div>
      </div>
    </motion.div>
  );
}
