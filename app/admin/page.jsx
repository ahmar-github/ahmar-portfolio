import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [total, featured, hackathons] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { featured: true } }),
    prisma.project.count({ where: { category: "Hackathon" } }),
  ]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass-card rounded-2xl p-6">
          <p className="text-sm text-slate-400">Total Projects</p>
          <p className="mt-2 text-4xl font-bold text-sky-400">{total}</p>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <p className="text-sm text-slate-400">Featured Projects</p>
          <p className="mt-2 text-4xl font-bold text-sky-400">{featured}</p>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <p className="text-sm text-slate-400">Hackathon Projects</p>
          <p className="mt-2 text-4xl font-bold text-sky-400">{hackathons}</p>
        </div>
      </div>
    </div>
  );
}
