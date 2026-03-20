import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { Home, BookOpen, PenTool, Bookmark, User } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { path: '/', label: 'Trang chủ', icon: Home },
  { path: '/topics', label: 'Đề bài', icon: BookOpen },
  { path: '/custom-write', label: 'Tự viết bài', icon: PenTool },
  { path: '/saved', label: 'Đã lưu', icon: Bookmark },
];

export const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 flex flex-col md:flex-row">
      {/* Desktop/Tablet Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-100 sticky top-0 h-screen shrink-0 z-40">
        <div className="p-8">
          <h1 className="text-xl font-bold font-serif text-slate-900 tracking-tight">Nghị luận xã hội</h1>
        </div>
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center px-4 py-3 rounded-xl font-medium transition-all group',
                  isActive 
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={cn(
                    "w-5 h-5 mr-3 transition-colors",
                    isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900"
                  )} />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative min-h-screen bg-white pb-24 md:pb-0">
        <div className="max-w-5xl mx-auto w-full h-full bg-white md:shadow-sm md:min-h-screen md:border-x border-slate-100">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden">
        <BottomNav />
      </div>
    </div>
  );
};
