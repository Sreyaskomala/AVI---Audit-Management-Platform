import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { SearchIcon } from './icons/SearchIcon';
import { BellIcon } from './icons/BellIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import { MenuIcon } from './icons/MenuIcon';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { UsersIcon } from './icons/UsersIcon';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setSidebarOpen }) => {
  const { currentUser, logout, setCurrentPage, theme, toggleTheme, toggleNotificationDrawer, notifications } =
    useAppContext();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isNight = theme === 'dark';

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 py-3 bg-white/85 dark:bg-[#061329]/85 backdrop-blur-md border-b border-sky-100 dark:border-sky-400/20 shadow-xs transition-colors duration-300 print:hidden">
      <div className="flex items-center">
        <button
          onClick={() => setSidebarOpen(true)}
          className="text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-white focus:outline-none lg:hidden mr-2"
          aria-label="Open Navigation"
        >
          <MenuIcon className="h-6 w-6" />
        </button>
        <div className="relative mx-1 sm:mx-2 lg:mx-0">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon className="h-4 w-4 text-slate-400" />
          </span>
          <input
            className="w-40 sm:w-64 pl-9 pr-4 py-2 text-sm text-slate-800 dark:text-slate-100 bg-sky-50/70 dark:bg-[#0B1E3D]/80 border border-sky-200 dark:border-sky-400/20 rounded-xl focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none transition-colors duration-200"
            type="text"
            placeholder="Search audits..."
          />
        </div>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Day Sky / Night Sky Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-pressed={isNight}
          title={isNight ? 'Switch to Day Sky view' : 'Switch to Night Sky view'}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer border ${
            isNight
              ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-sm shadow-amber-400/25 hover:bg-amber-300'
              : 'bg-slate-900 text-white border-slate-800 hover:bg-slate-800'
          }`}
        >
          {isNight ? (
            <>
              <SunIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Day Sky</span>
            </>
          ) : (
            <>
              <MoonIcon className="h-3.5 w-3.5 text-amber-300" />
              <span className="hidden sm:inline">Night Sky</span>
            </>
          )}
        </button>

        {/* Notifications trigger */}
        <div
          className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-400/20 cursor-pointer hover:bg-sky-100 dark:hover:bg-sky-500/20 transition-colors"
          onClick={toggleNotificationDrawer}
          title="Notifications"
        >
          <BellIcon className="h-5 w-5 text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-white" />
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
            </span>
          )}
        </div>

        {/* User profile menu */}
        <div className="relative" ref={dropdownRef}>
          <div
            className="flex items-center cursor-pointer py-1.5 px-2 rounded-xl hover:bg-sky-50 dark:hover:bg-sky-500/10 transition-colors"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <div className="h-9 w-9 rounded-full bg-sky-100 dark:bg-sky-500/20 flex items-center justify-center border border-sky-200 dark:border-sky-400/30 text-sky-700 dark:text-sky-300">
              <UsersIcon className="h-4 w-4" />
            </div>
            <div className="ml-2.5 hidden sm:block">
              <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">{currentUser?.name}</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {currentUser?.role} • {currentUser?.department}
              </p>
            </div>
            <ChevronDownIcon className="h-4 w-4 text-slate-400 ml-2 hidden sm:block" />
          </div>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#0B1E3D] rounded-xl overflow-hidden shadow-xl z-20 border border-sky-100 dark:border-sky-400/20 p-1">
              <button
                onClick={() => {
                  setCurrentPage('profile');
                  setDropdownOpen(false);
                }}
                className="w-full text-left block px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-sky-50 dark:hover:bg-sky-500/15"
              >
                Profile
              </button>
              <button
                onClick={logout}
                className="w-full text-left block px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/15"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
