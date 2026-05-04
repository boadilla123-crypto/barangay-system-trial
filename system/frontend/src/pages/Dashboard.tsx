export function Dashboard() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm text-slate-500">Total Residents</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-800">--</h2>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm text-slate-500">Registered Voters</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-800">--</h2>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm text-slate-500">Households</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-800">--</h2>
      </div>
    </div>
  );
}
