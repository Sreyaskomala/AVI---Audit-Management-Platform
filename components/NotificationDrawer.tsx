import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { ClockIcon } from './icons/ClockIcon';
import { FileTextIcon } from './icons/FileTextIcon';
import { XIcon } from './icons/XIcon';
import { Notification } from '../types';

const notificationIcons: Record<Notification['type'], React.ReactNode> = {
  CAR_DUE: <AlertTriangleIcon className="h-4 w-4 text-white" />,
  AUDIT_UPCOMING: <ClockIcon className="h-4 w-4 text-white" />,
  CAR_SUBMITTED: <FileTextIcon className="h-4 w-4 text-white" />,
  FINDING_DUE: <AlertTriangleIcon className="h-4 w-4 text-white" />,
  EXTENSION_REQUEST: <ClockIcon className="h-4 w-4 text-white" />,
  CAR_REJECTED: <XIcon className="h-4 w-4 text-white" />,
};

const notificationColors: Record<Notification['type'], string> = {
  CAR_DUE: 'bg-rose-500',
  AUDIT_UPCOMING: 'bg-sky-500',
  CAR_SUBMITTED: 'bg-emerald-500',
  FINDING_DUE: 'bg-amber-500',
  EXTENSION_REQUEST: 'bg-violet-500',
  CAR_REJECTED: 'bg-rose-600',
};

const NotificationDrawer: React.FC = () => {
  const { notifications, isNotificationDrawerOpen, toggleNotificationDrawer, setCurrentPage } = useAppContext();

  const handleNotificationClick = (type: Notification['type']) => {
    switch (type) {
      case 'CAR_DUE':
      case 'FINDING_DUE':
      case 'CAR_REJECTED':
      case 'CAR_SUBMITTED':
      case 'EXTENSION_REQUEST':
        setCurrentPage('car-management');
        break;
      case 'AUDIT_UPCOMING':
        setCurrentPage('audit-reports');
        break;
      default:
        break;
    }
    toggleNotificationDrawer();
  };

  if (!isNotificationDrawerOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 cursor-default bg-transparent" onClick={toggleNotificationDrawer} />

      <div className="fixed top-16 right-4 sm:right-6 z-50 w-80 sm:w-96 bg-white/95 dark:bg-[#0B1E3D]/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-sky-100 dark:border-sky-400/20 flex flex-col max-h-[80vh] origin-top-right">
        <div className="flex items-center justify-between px-4 py-3 border-b border-sky-100 dark:border-sky-400/20 bg-sky-50/80 dark:bg-[#061329]/80 rounded-t-2xl">
          <h2 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Notifications</h2>
          <span className="bg-sky-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {notifications.length}
          </span>
        </div>

        <div className="overflow-y-auto p-2 space-y-2">
          {notifications.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-sm text-slate-400">No notifications.</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => handleNotificationClick(notification.type)}
                className="flex items-start p-3 hover:bg-sky-50 dark:hover:bg-sky-500/15 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-sky-100 dark:hover:border-sky-400/20 group"
              >
                <div
                  className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center shadow-xs ${notificationColors[notification.type]}`}
                >
                  {notificationIcons[notification.type]}
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
                    {notification.message}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">{notification.time}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default NotificationDrawer;
