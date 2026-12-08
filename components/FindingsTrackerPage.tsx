import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { FindingStatus } from '../types';

const statusColorClasses: Record<FindingStatus, string> = {
  [FindingStatus.Open]: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-300',
  [FindingStatus.CARSubmitted]: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
  [FindingStatus.UnderReview]: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300',
  [FindingStatus.Closed]: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300',
  [FindingStatus.Rejected]: 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300',
};

const FindingsTrackerPage: React.FC = () => {
  const { findings, audits } = useAppContext();

  return (
    <div className="container mx-auto space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Findings Tracker
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Track open audit observations, regulatory findings, and resolution deadlines
        </p>
      </div>

      <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-600 dark:text-slate-300">
            <thead className="text-[11px] text-slate-500 dark:text-slate-300 uppercase bg-sky-50/90 dark:bg-sky-500/10 font-bold tracking-wider">
              <tr>
                <th className="px-5 py-3 rounded-l-lg">Finding ID</th>
                <th className="px-5 py-3">Audit Ref</th>
                <th className="px-5 py-3">Department</th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3">Level</th>
                <th className="px-5 py-3">Deadline</th>
                <th className="px-5 py-3 text-center rounded-r-lg">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-100/70 dark:divide-sky-400/15">
              {findings.map((finding) => {
                const audit = audits.find((a) => a.id === finding.auditId);
                return (
                  <tr key={finding.id} className="hover:bg-sky-50/60 dark:hover:bg-white/5 transition-colors">
                    <td className="px-5 py-3.5 font-bold font-mono text-slate-900 dark:text-white">
                      {finding.customId || finding.id}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-sky-700 dark:text-sky-300">{finding.auditId}</td>
                    <td className="px-5 py-3.5">{audit?.department}</td>
                    <td className="px-5 py-3.5 max-w-sm truncate" title={finding.description}>
                      {finding.description}
                    </td>
                    <td className="px-5 py-3.5">{finding.level}</td>
                    <td className="px-5 py-3.5 font-mono text-xs">
                      {new Date(finding.deadline).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap ${statusColorClasses[finding.status]}`}
                      >
                        {finding.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FindingsTrackerPage;
