import React from 'react';
import { Audit, AuditStatus, FindingStatus } from '../types';
import { useAppContext } from '../contexts/AppContext';

interface RecentAuditsTableProps {
  audits: Audit[];
}

const statusColorClasses: Record<AuditStatus, string> = {
  [AuditStatus.Draft]:
    'bg-slate-100 text-slate-600 border border-slate-300 border-dashed dark:bg-white/10 dark:text-slate-300 dark:border-slate-500',
  [AuditStatus.Scheduled]: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300',
  [AuditStatus.InProgress]: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300',
  [AuditStatus.CARPending]: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  [AuditStatus.Completed]: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
  [AuditStatus.Overdue]: 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300',
};

const RecentAuditsTable: React.FC<RecentAuditsTableProps> = ({ audits }) => {
  const { findings } = useAppContext();

  const getFindingCounts = (auditId: string) => {
    const relevantFindings = findings.filter((f) => f.auditId === auditId);
    return {
      open: relevantFindings.filter((f) => f.status !== FindingStatus.Closed).length,
      closed: relevantFindings.filter((f) => f.status === FindingStatus.Closed).length,
    };
  };

  return (
    <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Recent Audits</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-600 dark:text-slate-300">
          <thead className="text-[11px] text-slate-500 dark:text-slate-300 uppercase bg-sky-50/90 dark:bg-sky-500/10 font-bold tracking-wider">
            <tr>
              <th scope="col" className="px-5 py-3 rounded-l-lg">
                Ref No.
              </th>
              <th scope="col" className="px-5 py-3">
                Title
              </th>
              <th scope="col" className="px-5 py-3">
                Department
              </th>
              <th scope="col" className="px-5 py-3">
                Date
              </th>
              <th scope="col" className="px-5 py-3 text-center">
                Findings (Open/Closed)
              </th>
              <th scope="col" className="px-5 py-3 text-center rounded-r-lg">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-sky-100/70 dark:divide-sky-400/15">
            {audits.map((audit) => {
              const counts = getFindingCounts(audit.id);
              return (
                <tr key={audit.id} className="hover:bg-sky-50/60 dark:hover:bg-white/5 transition-colors">
                  <th scope="row" className="px-5 py-3.5 font-bold font-mono text-slate-900 dark:text-white whitespace-nowrap">
                    {audit.id}
                  </th>
                  <td className="px-5 py-3.5 font-medium text-slate-800 dark:text-slate-100">{audit.title}</td>
                  <td className="px-5 py-3.5">{audit.department}</td>
                  <td className="px-5 py-3.5 font-mono text-xs">{new Date(audit.date).toLocaleDateString()}</td>
                  <td className="px-5 py-3.5 text-center font-mono">
                    <span className="text-rose-600 dark:text-rose-400 font-bold">{counts.open}</span>
                    <span className="text-slate-400 mx-1">/</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">{counts.closed}</span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${statusColorClasses[audit.status]}`}
                    >
                      {audit.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentAuditsTable;
