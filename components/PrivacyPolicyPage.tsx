import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto pb-12 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Privacy Policy</h1>
      <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">1. Data Collection</h2>
          <p>
            We collect information necessary to facilitate the audit process, including user profiles (names, roles,
            departments) and audit-related documentation (findings, evidence, reports).
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">2. Data Usage</h2>
          <p>
            Your data is used solely for the purpose of providing the audit management service, generating reports, and
            tracking compliance history. We do not sell your data to third parties.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">3. Data Security</h2>
          <p>
            We employ industry-standard security measures to protect your data from unauthorized access, alteration, or
            destruction. However, no internet transmission is completely secure.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">4. User Rights</h2>
          <p>
            You have the right to access, correct, or request deletion of your personal data stored within the platform,
            subject to regulatory retention requirements for audit records.
          </p>
        </section>
        <div className="text-xs text-slate-400 mt-8 pt-6 border-t border-sky-100 dark:border-sky-400/15">
          Last updated: October 2025
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
