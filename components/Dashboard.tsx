import React, { useState } from 'react';
import MetricCard from './MetricCard';
import RecentAuditsTable from './RecentAuditsTable';
import NotificationsPanel from './NotificationsPanel';
import { FileTextIcon } from './icons/FileTextIcon';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { ClipboardListIcon } from './icons/ClipboardListIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { HelpCircleIcon } from './icons/HelpCircleIcon';
import { useAppContext } from '../contexts/AppContext';
import { AuditStatus, FindingStatus, UserRole, Location } from '../types';
import CreateAuditModal from './CreateAuditModal';
import Modal from './shared/Modal';

type DrilldownType = 'active-audits' | 'open-findings' | 'pending-cars' | 'completed-audits' | null;

const Dashboard: React.FC = () => {
  const { audits, findings, cars, setCurrentPage, currentUser } = useAppContext();
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [drilldownType, setDrilldownType] = useState<DrilldownType>(null);

  const filteredAudits = selectedLocation === 'All' ? audits : audits.filter((a) => a.location === selectedLocation);

  const filteredAuditIds = filteredAudits.map((a) => a.id);
  const filteredFindings = findings.filter((f) => filteredAuditIds.includes(f.auditId));
  const filteredCars = cars.filter((c) => filteredAuditIds.includes(c.auditId));

  const activeAuditsList = filteredAudits.filter(
    (a) => a.status === AuditStatus.InProgress || a.status === AuditStatus.Scheduled
  );
  const openFindingsList = filteredFindings.filter(
    (f) => f.status === FindingStatus.Open || f.status === FindingStatus.Rejected
  );
  const pendingCARsList = filteredCars.filter((c) => c.status === 'Pending Review');
  const completedAuditsList = filteredAudits.filter((a) => a.status === AuditStatus.Completed);

  const activeAudits = activeAuditsList.length;
  const openFindings = openFindingsList.length;
  const pendingCARs = pendingCARsList.length;
  const completedAudits = completedAuditsList.length;

  const canCreateAudit = currentUser?.role === UserRole.Auditor || currentUser?.department === 'Quality';

  const getDrilldownTitle = (type: DrilldownType) => {
    switch (type) {
      case 'active-audits':
        return 'Active Audits Details';
      case 'open-findings':
        return 'Open Findings Details';
      case 'pending-cars':
        return 'Pending CARs Details';
      case 'completed-audits':
        return 'Completed Audits Details';
      default:
        return '';
    }
  };

  const renderDrilldownContent = () => {
    switch (drilldownType) {
      case 'active-audits':
        return (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-600 dark:text-slate-300">
              <thead className="text-xs text-slate-500 dark:text-slate-300 uppercase bg-sky-50 dark:bg-sky-500/10">
                <tr>
                  <th className="px-6 py-3">Audit ID</th>
                  <th className="px-6 py-3">Title</th>
                  <th className="px-6 py-3">Department</th>
                  <th className="px-6 py-3">Date</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {activeAuditsList.map((a) => (
                  <tr key={a.id} className="border-b border-sky-100 dark:border-sky-400/15">
                    <td className="px-6 py-4 font-bold font-mono text-slate-900 dark:text-white">{a.id}</td>
                    <td className="px-6 py-4">{a.title}</td>
                    <td className="px-6 py-4">{a.department}</td>
                    <td className="px-6 py-4 font-mono">{new Date(a.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                          a.status === AuditStatus.InProgress
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {activeAuditsList.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-4 text-center text-slate-400">
                      No active audits found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        );
      case 'open-findings':
        return (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-600 dark:text-slate-300">
              <thead className="text-xs text-slate-500 dark:text-slate-300 uppercase bg-sky-50 dark:bg-sky-500/10">
                <tr>
                  <th className="px-6 py-3">Finding ID</th>
                  <th className="px-6 py-3">Audit Ref</th>
                  <th className="px-6 py-3">Description</th>
                  <th className="px-6 py-3">Level</th>
                  <th className="px-6 py-3">Deadline</th>
                </tr>
              </thead>
              <tbody>
                {openFindingsList.map((f) => (
                  <tr key={f.id} className="border-b border-sky-100 dark:border-sky-400/15">
                    <td className="px-6 py-4 font-bold font-mono text-slate-900 dark:text-white">
                      {f.customId || f.id}
                    </td>
                    <td className="px-6 py-4 font-mono">{f.auditId}</td>
                    <td className="px-6 py-4 max-w-xs truncate" title={f.description}>
                      {f.description}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                          f.level.includes('1')
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                        }`}
                      >
                        {f.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono">
                      {f.deadline ? new Date(f.deadline).toLocaleDateString() : 'N/A'}
                    </td>
                  </tr>
                ))}
                {openFindingsList.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-4 text-center text-slate-400">
                      No open findings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        );
      case 'pending-cars':
        return (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-600 dark:text-slate-300">
              <thead className="text-xs text-slate-500 dark:text-slate-300 uppercase bg-sky-50 dark:bg-sky-500/10">
                <tr>
                  <th className="px-6 py-3">CAR Ref</th>
                  <th className="px-6 py-3">Finding ID</th>
                  <th className="px-6 py-3">Submitted Date</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingCARsList.map((c) => (
                  <tr key={c.id} className="border-b border-sky-100 dark:border-sky-400/15">
                    <td className="px-6 py-4 font-bold font-mono text-slate-900 dark:text-white">CAR #{c.carNumber}</td>
                    <td className="px-6 py-4 font-mono">{c.findingId}</td>
                    <td className="px-6 py-4 font-mono">{new Date(c.submissionDate).toLocaleDateString()}</td>
                    <td className="px-6 py-4 truncate max-w-xs">{c.correctiveAction}</td>
                  </tr>
                ))}
                {pendingCARsList.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-slate-400">
                      No pending CARs found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        );
      case 'completed-audits':
        return (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-600 dark:text-slate-300">
              <thead className="text-xs text-slate-500 dark:text-slate-300 uppercase bg-sky-50 dark:bg-sky-500/10">
                <tr>
                  <th className="px-6 py-3">Audit ID</th>
                  <th className="px-6 py-3">Title</th>
                  <th className="px-6 py-3">Department</th>
                  <th className="px-6 py-3">Completed Date</th>
                </tr>
              </thead>
              <tbody>
                {completedAuditsList.map((a) => (
                  <tr key={a.id} className="border-b border-sky-100 dark:border-sky-400/15">
                    <td className="px-6 py-4 font-bold font-mono text-slate-900 dark:text-white">{a.id}</td>
                    <td className="px-6 py-4">{a.title}</td>
                    <td className="px-6 py-4">{a.department}</td>
                    <td className="px-6 py-4 font-mono">
                      {a.reportDate ? new Date(a.reportDate).toLocaleDateString() : 'N/A'}
                    </td>
                  </tr>
                ))}
                {completedAuditsList.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-slate-400">
                      No completed audits found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Compliance &amp; Audit Dashboard
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            AVI India Aviation Audit Management Platform
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {canCreateAudit && (
            <button
              onClick={() => setCreateModalOpen(true)}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-xl shadow-md shadow-sky-600/20 flex items-center gap-1.5 text-xs sm:text-sm transition-all cursor-pointer"
            >
              <span>+</span> Schedule New Audit
            </button>
          )}
          <button
            onClick={() => setCurrentPage('help')}
            className="text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 font-semibold text-xs sm:text-sm flex items-center gap-1 cursor-pointer px-2.5 py-2 rounded-xl hover:bg-sky-50 dark:hover:bg-sky-500/10 transition-colors"
            title="View User Guide"
          >
            <HelpCircleIcon className="h-4 w-4" /> Need Help?
          </button>
          <div className="flex items-center">
            <label className="mr-2 text-xs text-slate-500 dark:text-slate-400 font-semibold hidden sm:inline">
              Location:
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="border border-sky-200 dark:border-sky-400/25 rounded-xl px-3 py-2 text-xs sm:text-sm bg-white/90 dark:bg-[#0B1E3D]/90 text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none"
            >
              <option value="All">All Locations</option>
              {Object.values(Location).map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard
          title="Active Audits"
          value={activeAudits}
          icon={<FileTextIcon className="h-7 w-7 text-sky-600 dark:text-sky-400" />}
          color="primary"
          onClick={() => setDrilldownType('active-audits')}
        />
        <MetricCard
          title="Open Findings"
          value={openFindings}
          icon={<AlertTriangleIcon className="h-7 w-7 text-amber-500" />}
          color="warning"
          onClick={() => setDrilldownType('open-findings')}
        />
        <MetricCard
          title="Pending CARs"
          value={pendingCARs}
          icon={<ClipboardListIcon className="h-7 w-7 text-rose-500" />}
          color="danger"
          onClick={() => setDrilldownType('pending-cars')}
        />
        <MetricCard
          title="Completed Audits"
          value={completedAudits}
          icon={<CheckCircleIcon className="h-7 w-7 text-emerald-500" />}
          color="success"
          onClick={() => setDrilldownType('completed-audits')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md p-5 rounded-2xl border border-sky-100 dark:border-sky-400/20 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3.5">Quick Actions</h2>
            <div className="flex flex-wrap gap-3">
              {canCreateAudit && (
                <button
                  onClick={() => setCreateModalOpen(true)}
                  className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-xl text-xs sm:text-sm shadow-md shadow-sky-600/20 transition-all cursor-pointer"
                >
                  Create New Audit
                </button>
              )}
              <button
                onClick={() => setCurrentPage('car-management')}
                className="bg-sky-50/80 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/20 text-sky-800 dark:text-sky-200 font-bold py-2 px-4 rounded-xl text-xs sm:text-sm border border-sky-200 dark:border-sky-400/25 transition-all cursor-pointer"
              >
                Submit CAR
              </button>
              <button
                onClick={() => setCurrentPage('findings-tracker')}
                className="bg-sky-50/80 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/20 text-sky-800 dark:text-sky-200 font-bold py-2 px-4 rounded-xl text-xs sm:text-sm border border-sky-200 dark:border-sky-400/25 transition-all cursor-pointer"
              >
                Track Findings
              </button>
              {canCreateAudit && (
                <button
                  onClick={() => setCurrentPage('audit-reports')}
                  className="bg-sky-50/80 dark:bg-sky-500/10 hover:bg-sky-100 dark:hover:bg-sky-500/20 text-sky-800 dark:text-sky-200 font-bold py-2 px-4 rounded-xl text-xs sm:text-sm border border-sky-200 dark:border-sky-400/25 transition-all cursor-pointer"
                >
                  Generate Report
                </button>
              )}
            </div>
          </div>

          <RecentAuditsTable audits={filteredAudits} />
        </div>

        <div className="lg:col-span-1">
          <NotificationsPanel />
        </div>
      </div>

      {isCreateModalOpen && (
        <CreateAuditModal isOpen={isCreateModalOpen} onClose={() => setCreateModalOpen(false)} />
      )}

      {drilldownType && (
        <Modal title={getDrilldownTitle(drilldownType)} onClose={() => setDrilldownType(null)} size="4xl">
          {renderDrilldownContent()}
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setDrilldownType(null)}
              className="bg-sky-50 dark:bg-white/10 hover:bg-sky-100 dark:hover:bg-white/15 text-slate-700 dark:text-white border border-sky-200 dark:border-sky-400/25 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Dashboard;
