import { CalendarClock, UserCheck, Users } from 'lucide-react';

// Static sample data for the dashboard
const stats = [
  { label: 'Total employees', value: 12, icon: Users },
  { label: 'Present today', value: 9, icon: UserCheck },
  { label: 'Pending leave requests', value: 3, icon: CalendarClock },
];

const overview = [
  { label: 'Present', count: 8, bar: 'bg-green-500' },
  { label: 'Late', count: 1, bar: 'bg-amber-500' },
  { label: 'On Leave', count: 2, bar: 'bg-blue-500' },
  { label: 'Absent', count: 1, bar: 'bg-red-500' },
];

export default function Dashboard() {
  const total = overview.reduce((sum, o) => sum + o.count, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <div className="text-sm text-slate-500">{label}</div>
              <div className="mt-1 text-3xl font-semibold">{value}</div>
            </div>
            <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
              <Icon size={22} />
            </div>
          </div>
        ))}
      </div>

      <section className="max-w-2xl rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold">Attendance overview</h2>
        <p className="mb-4 text-sm text-slate-500">Today, 8 Dec 2026</p>
        <div className="mb-5 flex h-3 overflow-hidden rounded-full bg-slate-100">
          {overview.map((o) => (
            <div key={o.label} className={o.bar} style={{ width: `${(o.count / total) * 100}%` }} />
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          {overview.map((o) => (
            <li key={o.label} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${o.bar}`} />
              {o.label}: <b>{o.count}</b>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
