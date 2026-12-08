'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarDays, Clock, LayoutDashboard, Users } from 'lucide-react';

const links = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/employees', label: 'Employees', icon: Users },
  { href: '/attendance', label: 'Attendance', icon: Clock },
  { href: '/leaves', label: 'Leave Management', icon: CalendarDays },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-16 shrink-0 flex-col bg-slate-900 text-slate-300 md:w-60">
      <div className="flex h-16 items-center gap-2 px-4 text-lg font-semibold text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-sm">P</span>
        <span className="hidden md:inline">PeopleCore</span>
      </div>
      <nav className="mt-2 flex flex-col gap-1 px-2">
        {links.map(({ href, label, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              title={label}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                active ? 'bg-teal-600 text-white' : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={18} />
              <span className="hidden md:inline">{label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
