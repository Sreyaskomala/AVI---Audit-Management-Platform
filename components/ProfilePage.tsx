import React, { useState, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';

const ProfilePage: React.FC = () => {
  const { currentUser, updateCurrentUserDetails } = useAppContext();
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setDepartment(currentUser.department);
    }
  }, [currentUser]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUserDetails({ name, department });
    setIsEditing(false);
  };

  if (!currentUser) return null;

  return (
    <div className="container mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">User Profile</h1>

      <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20 overflow-hidden">
        <div className="bg-sky-50/90 dark:bg-[#061329]/80 p-6 flex flex-col items-center justify-center border-b border-sky-100 dark:border-sky-400/20">
          <div className="h-24 w-24 rounded-full bg-white dark:bg-[#0B1E3D] p-1 shadow-md mb-4 overflow-hidden border border-sky-200 dark:border-sky-400/30">
            <img src={currentUser.avatarUrl} alt={currentUser.name} className="h-full w-full rounded-full object-cover" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{currentUser.name}</h2>
          <p className="text-xs font-semibold text-sky-700 dark:text-sky-300 mt-0.5">{currentUser.role}</p>
        </div>

        <div className="p-6 sm:p-8">
          {!isEditing ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">{currentUser.name}</p>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Department
                  </label>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">{currentUser.department}</p>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Role
                  </label>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">{currentUser.role}</p>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    User ID
                  </label>
                  <p className="text-base font-mono font-semibold text-sky-600 dark:text-sky-400">#{currentUser.id}</p>
                </div>
              </div>

              <div className="pt-6 border-t border-sky-100 dark:border-sky-400/15">
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm shadow-md shadow-sky-600/20 transition-all cursor-pointer"
                >
                  Edit Profile
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-sky-200 dark:border-sky-400/25 rounded-xl p-2.5 bg-sky-50/70 dark:bg-[#061329]/85 text-slate-900 dark:text-white focus:border-sky-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2">
                  Department
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full border border-sky-200 dark:border-sky-400/25 rounded-xl p-2.5 bg-sky-50/70 dark:bg-[#061329]/85 text-slate-900 dark:text-white focus:border-sky-500 outline-none"
                  required
                />
                <p className="text-xs text-slate-400 mt-1">
                  Note: Changing department might affect audit assignments.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-sky-50 dark:bg-white/10 hover:bg-sky-100 dark:hover:bg-white/15 text-slate-700 dark:text-white font-bold py-2 px-4 rounded-xl text-sm border border-sky-200 dark:border-sky-400/25 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-6 rounded-xl text-sm shadow-md shadow-sky-600/20 cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
