import React from 'react';

const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto pb-12 space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        Terms and Conditions
      </h1>
      <div className="bg-white/90 dark:bg-[#0B1E3D]/75 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-sm border border-sky-100 dark:border-sky-400/20 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">1. Introduction</h2>
          <p>
            Welcome to AVI. By accessing our website and using our audit management services, you agree to be bound by
            these Terms and Conditions.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">2. Use of Platform</h2>
          <p>
            You agree to use the platform only for lawful purposes related to aviation compliance and quality assurance.
            Unauthorized access or misuse of data is strictly prohibited.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">3. Data Integrity</h2>
          <p>
            Users are responsible for the accuracy of the data entered into the system, including audit findings,
            corrective actions, and evidence uploads.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">4. Limitation of Liability</h2>
          <p>
            AVI is a tool to assist in compliance management. We are not liable for any regulatory fines or operational
            incidents resulting from the use or misuse of this platform.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">5. Updates</h2>
          <p>
            We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance
            of the new terms.
          </p>
        </section>
        <div className="text-xs text-slate-400 mt-8 pt-6 border-t border-sky-100 dark:border-sky-400/15">
          Last updated: October 2025
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
