import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { AuditStatus, UserRole } from '../types';
import { ChevronDownIcon } from './icons/ChevronDownIcon';
import CreateAuditModal from './CreateAuditModal';
import Modal from './shared/Modal';
import AuditReportView from './AuditReportView';

const AuditPlanningPage: React.FC = () => {
  const { audits, currentUser, findings: allFindings } = useAppContext();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');

  const [viewAuditId, setViewAuditId] = useState<string | null>(null);
  const [editAuditId, setEditAuditId] = useState<string | null>(null);

  const canCreateAudit = currentUser?.role === UserRole.Auditor || currentUser?.department === 'Quality';

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const handleDayClick = (day: number) => {
    if (!canCreateAudit) return;
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(
      day
    ).padStart(2, '0')}`;
    setSelectedDate(dateStr);
    setEditAuditId(null);
    setCreateModalOpen(true);
  };

  const handleAuditClick = (e: React.MouseEvent, auditId: string, status: AuditStatus) => {
    e.stopPropagation();
    if (status === AuditStatus.Draft && canCreateAudit) {
      setEditAuditId(auditId);
      setCreateModalOpen(true);
    } else {
      setViewAuditId(auditId);
    }
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(
        <div
          key={`empty-${i}`}
          className="h-32 border border-sky-100/80 dark:border-sky-400/10 bg-sky-50/40 dark:bg-[#061329]/40"
        />
      );
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(
        d
      ).padStart(2, '0')}`;

      const daysAudits = audits.filter((a) => {
        if (a.date === dateStr) return true;
        if (a.additionalDates && a.additionalDates.includes(dateStr)) return true;
        return false;
      });

      days.push(
        <div
          key={d}
          onClick={() => handleDayClick(d)}
          className={`h-32 border border-sky-100 dark:border-sky-400/15 bg-white/80 dark:bg-[#0B1E3D]/60 p-2 overflow-y-auto transition-colors group relative ${
            canCreateAudit ? 'cursor-pointer hover:bg-sky-50/90 dark:hover:bg-sky-500/10' : ''
          }`}
        >
          <div className="flex justify-between items-start">
            <span
              className={`text-sm font-bold ${
                daysAudits.length > 0 ? 'text-sky-600 dark:text-sky-400' : 'text-slate-400'
              }`}
            >
              {d}
            </span>
            {canCreateAudit && (
              <span className="hidden group-hover:block absolute top-2 right-2 text-[11px] text-sky-600 dark:text-sky-300 font-semibold">
                + Schedule
              </span>
            )}
            {daysAudits.length > 0 && !canCreateAudit && (
              <span className="h-2 w-2 rounded-full bg-sky-500" />
            )}
          </div>
          <div className="mt-1 space-y-1">
            {daysAudits.map((audit, idx) => (
              <div
                key={`${audit.id}-${idx}`}
                onClick={(e) => handleAuditClick(e, audit.id, audit.status)}
                className={`text-xs p-1 rounded truncate cursor-pointer hover:opacity-85 border-l-2 shadow-xs ${
                  audit.status === AuditStatus.Draft
                    ? 'bg-slate-100 border-slate-500 text-slate-700 italic border-dashed dark:bg-white/10 dark:text-slate-200'
                    : audit.status === AuditStatus.Completed
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
                      : audit.status === AuditStatus.Overdue
                        ? 'bg-rose-100 border-rose-500 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                        : 'bg-sky-100 border-sky-500 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200'
                }`}
                title={`${audit.id}: ${audit.title} (${audit.department}) ${audit.status === AuditStatus.Draft ? '[DRAFT]' : ''}`}
              >
                {audit.status === AuditStatus.Draft ? '📝 [DRAFT] ' : ''}
                {audit.department} - {audit.id}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return days;
  };

  const editingAudit = audits.find((a) => a.id === editAuditId);
  const editingFindings = allFindings.filter((f) => f.auditId === editAuditId);

  return (
    <div className="container mx-auto h-full flex flex-col space-y-5">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Audit Planning Calendar
        </h1>
        <div className="flex items-center space-x-3 bg-white/90 dark:bg-[#0B1E3D]/80 p-1.5 rounded-xl shadow-xs border border-sky-100 dark:border-sky-400/20 self-start sm:self-auto">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-sky-50 dark:hover:bg-sky-500/15 rounded-lg text-slate-600 dark:text-slate-200 cursor-pointer"
          >
            <ChevronDownIcon className="h-5 w-5 transform rotate-90" />
          </button>
          <span className="text-sm sm:text-base font-bold w-40 sm:w-48 text-center text-slate-900 dark:text-white">
            {months[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-sky-50 dark:hover:bg-sky-500/15 rounded-lg text-slate-600 dark:text-slate-200 cursor-pointer"
          >
            <ChevronDownIcon className="h-5 w-5 transform -rotate-90" />
          </button>
        </div>
      </div>

      <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20 flex-1 flex flex-col overflow-hidden">
        <div className="grid grid-cols-7 border-b border-sky-100 dark:border-sky-400/20 bg-sky-50/80 dark:bg-[#061329]/80">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div
              key={day}
              className="py-3 text-center text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 flex-1 min-w-[640px]">{renderCalendarDays()}</div>
      </div>

      <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-slate-200 border-slate-500 border border-dashed rounded" />
          <span>Draft</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-sky-100 border-sky-500 border rounded" />
          <span>Scheduled / In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-emerald-100 border-emerald-500 border rounded" />
          <span>Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-rose-100 border-rose-500 border rounded" />
          <span>Overdue</span>
        </div>
        <div className="ml-auto text-slate-400 italic">
          {canCreateAudit ? 'Click a day to schedule. Click a Draft to edit.' : 'View-only access.'}
        </div>
      </div>

      {isCreateModalOpen && (
        <CreateAuditModal
          isOpen={isCreateModalOpen}
          onClose={() => {
            setCreateModalOpen(false);
            setEditAuditId(null);
          }}
          initialDate={selectedDate}
          existingAudit={editingAudit}
          existingFindings={editingFindings}
        />
      )}

      {viewAuditId && (
        <Modal size="4xl" title={`Audit Report: ${viewAuditId}`} onClose={() => setViewAuditId(null)}>
          <AuditReportView auditId={viewAuditId} />
        </Modal>
      )}
    </div>
  );
};

export default AuditPlanningPage;
