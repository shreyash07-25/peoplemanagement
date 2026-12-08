import { UserCircle } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6">
      <span className="text-sm text-slate-500">Human Resource Management System</span>
      <div className="flex items-center gap-2 text-sm font-medium">
        <UserCircle size={26} className="text-slate-400" />
        HR Admin
      </div>
    </header>
  );
}
