import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, PenTool, Bookmark } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { path: '/', label: 'Trang chủ', icon: Home },
  { path: '/topics', label: 'Đề bài', icon: BookOpen },
  { path: '/write', label: 'Viết bài', icon: PenTool },
  { path: '/saved', label: 'Đã lưu', icon: Bookmark },
];

export const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 pb-safe z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center w-full h-full space-y-1 transition-all',
                isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn(
                  "w-6 h-6 transition-all",
                  isActive ? "scale-110" : "scale-100"
                )} />
                <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
