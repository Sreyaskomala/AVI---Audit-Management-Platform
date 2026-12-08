import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { User } from '../types';
import { Logo } from './Logo';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';

const LoginPage: React.FC = () => {
  const { users, login, setCurrentPage, theme, toggleTheme } = useAppContext();
  const [selectedUserId, setSelectedUserId] = useState<string>(users[0]?.id.toString() || '');
  const isNight = theme === 'dark';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUserId) {
      login(parseInt(selectedUserId, 10));
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen px-4 py-12">
      {/* Top-right Day/Night toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isNight}
        className={`fixed top-5 right-5 z-20 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer border shadow-md ${
          isNight
            ? 'bg-amber-400 text-slate-950 border-amber-300 hover:bg-amber-300'
            : 'bg-slate-900 text-white border-slate-800 hover:bg-slate-800'
        }`}
      >
        {isNight ? (
          <>
            <SunIcon className="h-3.5 w-3.5" />
            <span>Day Sky</span>
          </>
        ) : (
          <>
            <MoonIcon className="h-3.5 w-3.5 text-amber-300" />
            <span>Night Sky</span>
          </>
        )}
      </button>

      <div className="w-full max-w-md p-8 bg-white/90 dark:bg-[#0B1E3D]/85 backdrop-blur-xl rounded-3xl shadow-2xl shadow-sky-900/10 dark:shadow-black/50 border border-sky-100 dark:border-sky-400/20 flex flex-col">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-16 w-auto mb-3 text-slate-900 dark:text-white" />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-500/15 border border-sky-100 dark:border-sky-400/25 text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 mb-3">
            Civil Aviation Quality &amp; Audit OS
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">AVI Login</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Audit Management Platform • DGCA / EASA / ICAO Aligned
          </p>
        </div>

        <form className="mt-8 space-y-5" onSubmit={handleLogin}>
          <div>
            <label
              htmlFor="user-select"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2"
            >
              Select User to Login As
            </label>
            <select
              id="user-select"
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="block w-full px-3.5 py-2.5 bg-sky-50/70 dark:bg-[#061329]/85 border border-sky-200 dark:border-sky-400/25 rounded-xl text-slate-800 dark:text-slate-100 shadow-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 text-sm"
            >
              {users.map((user: User) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.role} - {user.department})
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-sky-600 hover:bg-sky-700 shadow-lg shadow-sky-600/25 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all cursor-pointer"
          >
            Sign in to AMS Console
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-sky-100 dark:border-sky-400/15">
          <div className="flex flex-col items-center space-y-3">
            <button
              onClick={() => setCurrentPage('help')}
              className="text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 font-semibold text-sm flex items-center gap-2 group cursor-pointer"
            >
              <span className="bg-sky-50 dark:bg-sky-500/15 group-hover:bg-sky-100 dark:group-hover:bg-sky-500/25 px-2 py-0.5 rounded-full text-xs font-bold transition-colors border border-sky-100 dark:border-sky-400/25">
                ?
              </span>
              How to use this platform
            </button>

            <div className="flex space-x-4 text-xs text-slate-500 dark:text-slate-400">
              <button
                onClick={() => setCurrentPage('terms')}
                className="hover:underline hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <span>•</span>
              <button
                onClick={() => setCurrentPage('privacy')}
                className="hover:underline hover:text-slate-800 dark:hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
