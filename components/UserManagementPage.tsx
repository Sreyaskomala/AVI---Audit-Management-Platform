import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { User, UserRole } from '../types';
import Modal from './shared/Modal';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';

const UserManagementPage: React.FC = () => {
  const { currentUser, users, addUser, updateUser, deleteUser } = useAppContext();
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    department: '',
    role: UserRole.Auditee,
  });

  const openCreateModal = () => {
    setEditingUser(null);
    setFormData({ name: '', department: '', role: UserRole.Auditee });
    setModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setFormData({ name: user.name, department: user.department, role: user.role });
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateUser({ ...editingUser, ...formData });
    } else {
      addUser(formData);
    }
    handleCloseModal();
  };

  const handleDelete = (userId: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(userId);
    }
  };

  if (currentUser?.role !== UserRole.Auditor) {
    return (
      <div className="container mx-auto bg-white/90 dark:bg-[#0B1E3D]/75 p-6 rounded-2xl border border-rose-200 dark:border-rose-400/25">
        <h1 className="text-2xl font-bold text-rose-600 dark:text-rose-400">Access Denied</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          You do not have permission to view this page.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            User Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage auditors, department heads, and platform access roles
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-xl text-sm shadow-md shadow-sky-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          + Create New User
        </button>
      </div>

      <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-600 dark:text-slate-300">
            <thead className="text-[11px] text-slate-500 dark:text-slate-300 uppercase bg-sky-50/90 dark:bg-sky-500/10 font-bold tracking-wider">
              <tr>
                <th className="px-5 py-3 rounded-l-lg">Name</th>
                <th className="px-5 py-3">Department</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3 text-center rounded-r-lg">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-100/70 dark:divide-sky-400/15">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-sky-50/60 dark:hover:bg-white/5 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="font-bold text-slate-900 dark:text-white">{user.name}</div>
                  </td>
                  <td className="px-5 py-3.5">{user.department}</td>
                  <td className="px-5 py-3.5">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-100 dark:border-sky-400/20">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-center space-x-1">
                    <button
                      onClick={() => openEditModal(user)}
                      className="text-sky-600 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 p-2 cursor-pointer"
                    >
                      <EditIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="text-rose-500 hover:text-rose-700 p-2 cursor-pointer"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <Modal title={editingUser ? 'Edit User' : 'Create User'} onClose={handleCloseModal}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-sky-200 dark:border-sky-400/25 rounded-xl p-2.5 bg-sky-50/70 dark:bg-[#061329]/85 text-slate-900 dark:text-white outline-none focus:border-sky-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full border border-sky-200 dark:border-sky-400/25 rounded-xl p-2.5 bg-sky-50/70 dark:bg-[#061329]/85 text-slate-900 dark:text-white outline-none focus:border-sky-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border border-sky-200 dark:border-sky-400/25 rounded-xl p-2.5 bg-sky-50/70 dark:bg-[#061329]/85 text-slate-900 dark:text-white outline-none focus:border-sky-500"
                required
              >
                {Object.values(UserRole).map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={handleCloseModal}
                className="bg-sky-50 dark:bg-white/10 text-slate-700 dark:text-white font-bold py-2 px-4 rounded-xl text-sm border border-sky-200 dark:border-sky-400/25 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-5 rounded-xl text-sm shadow-md cursor-pointer"
              >
                {editingUser ? 'Save Changes' : 'Create User'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default UserManagementPage;
