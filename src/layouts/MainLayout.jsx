import Sidebar from "../components/Sidebar";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex">
      <Sidebar />

      <main className="flex-1 p-8 bg-slate-950">
        {children}
      </main>
    </div>
  );
}