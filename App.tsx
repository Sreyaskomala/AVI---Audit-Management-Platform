import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import { useAppContext } from './contexts/AppContext';
import LoginPage from './components/LoginPage';
import AuditReportsPage from './components/AuditReportsPage';
import CarManagementPage from './components/CarManagementPage';
import FindingsTrackerPage from './components/FindingsTrackerPage';
import UserManagementPage from './components/UserManagementPage';
import ProfilePage from './components/ProfilePage';
import AuditPlanningPage from './components/AuditPlanningPage';
import NotificationDrawer from './components/NotificationDrawer';
import HelpPage from './components/HelpPage';
import TermsPage from './components/TermsPage';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import { Logo } from './components/Logo';
import { SkyBackdrop } from './components/SkyBackdrop';

const App: React.FC = () => {
  const { currentUser, currentPage, setCurrentPage } = useAppContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const publicPages = ['help', 'terms', 'privacy'];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'audit-reports':
        return <AuditReportsPage />;
      case 'car-management':
        return <CarManagementPage />;
      case 'findings-tracker':
        return <FindingsTrackerPage />;
      case 'audit-planning':
        return <AuditPlanningPage />;
      case 'user-management':
        return <UserManagementPage />;
      case 'profile':
        return <ProfilePage />;
      case 'help':
        return <HelpPage />;
      case 'terms':
        return <TermsPage />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      default:
        return <Dashboard />;
    }
  };

  // 1. Public View (Help/Terms/Privacy before login)
  if (!currentUser && publicPages.includes(currentPage)) {
    return (
      <div className="relative min-h-screen bg-transparent bg-sky-grid transition-colors duration-300">
        <SkyBackdrop />
        <div className="relative z-10 min-h-screen flex flex-col">
          <header className="bg-white/85 dark:bg-[#061329]/85 backdrop-blur-md border-b border-sky-100 dark:border-sky-400/20 shadow-xs sticky top-0 z-30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('login')}>
                <Logo className="h-9 w-auto text-slate-900 dark:text-white" />
              </div>
              <button
                onClick={() => setCurrentPage('login')}
                className="text-sm font-semibold text-sky-700 dark:text-sky-300 hover:text-sky-800 dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>←</span> Back to Login
              </button>
            </div>
          </header>
          <main className="avi-content-scope max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
            {renderPage()}
          </main>
        </div>
      </div>
    );
  }

  // 2. Login View
  if (!currentUser) {
    return (
      <div className="relative min-h-screen bg-transparent bg-sky-grid">
        <SkyBackdrop />
        <div className="relative z-10">
          <LoginPage />
        </div>
      </div>
    );
  }

  // 3. Authenticated App View
  return (
    <div className="relative flex h-screen bg-transparent bg-sky-grid overflow-hidden">
      <SkyBackdrop />
      <div className="relative z-10 flex h-screen w-full overflow-hidden">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header setSidebarOpen={setSidebarOpen} />
          <main className="avi-content-scope flex-1 overflow-x-hidden overflow-y-auto bg-transparent p-4 sm:p-6">
            {renderPage()}
          </main>
        </div>
        <NotificationDrawer />
      </div>
    </div>
  );
};

export default App;
