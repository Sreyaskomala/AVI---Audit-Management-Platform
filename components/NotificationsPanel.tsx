import React from 'react';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { ClockIcon } from './icons/ClockIcon';
import { FileTextIcon } from './icons/FileTextIcon';
import { XIcon } from './icons/XIcon';
import { useAppContext } from '../contexts/AppContext';
import { Notification } from '../types';

export const notificationIcons: Record<Notification['type'], React.ReactNode> = {
  CAR_DUE: <AlertTriangleIcon className="h-4 w-4 text-white" />,
  AUDIT_UPCOMING: <ClockIcon className="h-4 w-4 text-white" />,
  CAR_SUBMITTED: <FileTextIcon className="h-4 w-4 text-white" />,
  FINDING_DUE: <AlertTriangleIcon className="h-4 w-4 text-white" />,
  EXTENSION_REQUEST: <ClockIcon className="h-4 w-4 text-white" />,
  CAR_REJECTED: <XIcon className="h-4 w-4 text-white" />,
};

export const notificationColors: Record<Notification['type'], string> = {
  CAR_DUE: 'bg-rose-500',
  AUDIT_UPCOMING: 'bg-sky-500',
  CAR_SUBMITTED: 'bg-emerald-500',
  FINDING_DUE: 'bg-amber-500',
  EXTENSION_REQUEST: 'bg-violet-500',
  CAR_REJECTED: 'bg-rose-600',
};

const NotificationsPanel: React.FC = () => {
  const { notifications, setCurrentPage, toggleNotificationDrawer } = useAppContext();

  const recentNotifications = notifications.slice(0, 5);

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
  };

  return (
    <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20 h-full flex flex-col">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Notifications &amp; Reminders</h2>
      <div className="space-y-3 flex-1">
        {recentNotifications.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-8">No new notifications.</p>
        ) : (
          recentNotifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification.type)}
              className="flex items-start p-3 rounded-xl bg-sky-50/50 dark:bg-white/5 hover:bg-sky-50 dark:hover:bg-sky-500/15 border border-sky-100/70 dark:border-sky-400/15 cursor-pointer transition-colors"
            >
              <div
                className={`flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center ${notificationColors[notification.type]}`}
              >
                {notificationIcons[notification.type]}
              </div>
              <div className="ml-3.5 flex-1">
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 font-semibold leading-snug">
                  {notification.message}
                </p>
                <p className="text-[11px] text-slate-400 mt-1">{notification.time} • Email sent</p>
              </div>
            </div>
          ))
        )}
      </div>
      {notifications.length > 0 && (
        <button
          onClick={toggleNotificationDrawer}
          className="w-full mt-5 text-xs text-sky-600 dark:text-sky-400 font-bold hover:underline cursor-pointer"
        >
          View all history ({notifications.length})
        </button>
      )}
    </div>
  );
};

export default NotificationsPanel;
