import React from 'react';
import { BarChartIcon } from './icons/BarChartIcon';
import { FileTextIcon } from './icons/FileTextIcon';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { FolderIcon } from './icons/FolderIcon';
import { UsersIcon } from './icons/UsersIcon';
import { SettingsIcon } from './icons/SettingsIcon';
import { XIcon } from './icons/XIcon';
import { HelpCircleIcon } from './icons/HelpCircleIcon';
import { useAppContext } from '../contexts/AppContext';
import { UserRole } from '../types';
import { Logo } from './Logo';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

interface NavLinkProps {
  icon: React.ReactNode;
  text: string;
  pageKey: string;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const { currentPage, setCurrentPage, currentUser } = useAppContext();

  const NavLink: React.FC<NavLinkProps> = ({ icon, text, pageKey }) => (
    <button
      onClick={() => {
        setCurrentPage(pageKey);
        setSidebarOpen(false);
      }}
      className={`flex items-center w-full px-3.5 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 text-left ${
        currentPage === pageKey
          ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20 font-semibold'
          : 'text-slate-600 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-sky-500/15 hover:text-sky-700 dark:hover:text-white'
      }`}
    >
      {icon}
      <span className="ml-3.5">{text}</span>
    </button>
  );

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-xs z-20 lg:hidden ${
          sidebarOpen ? 'block' : 'hidden'
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out w-64 bg-white/88 dark:bg-[#061329]/88 backdrop-blur-md border-r border-sky-100 dark:border-sky-400/20 shadow-xl shadow-sky-900/5 dark:shadow-black/40 z-30 flex flex-col print:hidden`}
      >
        <div className="flex items-center justify-between p-4 border-b border-sky-100 dark:border-sky-400/20">
          <div className="flex items-center justify-center w-full">
            <Logo className="h-11 w-auto text-slate-900 dark:text-white" />
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-slate-500 dark:text-slate-400 focus:outline-none lg:hidden absolute right-4"
            aria-label="Close Navigation"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-grow px-3.5 py-5 space-y-1.5 overflow-y-auto">
          <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-sky-700/70 dark:text-sky-300/60">
            Compliance Modules
          </div>
          <NavLink icon={<BarChartIcon className="h-5 w-5" />} text="Dashboard" pageKey="dashboard" />
          <NavLink icon={<FileTextIcon className="h-5 w-5" />} text="Audit Reports" pageKey="audit-reports" />

          {currentUser?.role === UserRole.Auditor && (
            <NavLink icon={<AlertTriangleIcon className="h-5 w-5" />} text="Findings Tracker" pageKey="findings-tracker" />
          )}
          <NavLink icon={<ClipboardListIcon className="h-5 w-5" />} text="CAR Management" pageKey="car-management" />
          {currentUser?.role === UserRole.Auditor && (
            <NavLink icon={<FolderIcon className="h-5 w-5" />} text="Audit Planning" pageKey="audit-planning" />
          )}
        </nav>

        <div className="px-3.5 py-4 border-t border-sky-100 dark:border-sky-400/20 space-y-1.5">
          {currentUser?.role === UserRole.Auditor && (
            <NavLink icon={<UsersIcon className="h-5 w-5" />} text="User Management" pageKey="user-management" />
          )}
          <NavLink icon={<HelpCircleIcon className="h-5 w-5" />} text="Help & Guide" pageKey="help" />
          <NavLink icon={<SettingsIcon className="h-5 w-5" />} text="Profile" pageKey="profile" />

          <div className="pt-2">
            <div className="rounded-xl bg-sky-50/90 dark:bg-sky-500/10 border border-sky-100 dark:border-sky-400/20 px-3 py-2 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                  AVI India Suite
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">ams.aviindia.in</p>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
