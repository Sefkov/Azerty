
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import AdminDashboard from './components/AdminDashboard';
import AccountingSection from './components/AccountingSection';
import LegalAssistant from './components/LegalAssistant';
import ResidentPortal from './components/ResidentPortal';
import ResidentsManagement from './components/ResidentsManagement';
import Login from './components/Login';
import ResidentLogin from './components/ResidentLogin';
import { Role, RegistrationRequest } from './types';
import { ICONS } from './constants';

const App: React.FC = () => {
  const [role, setRole] = useState<Role>('RESIDENT');
  const [activeTab, setActiveTab] = useState('res-dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isResidentAuthenticated, setIsResidentAuthenticated] = useState(false);
  
  // Fake state for pending registrations that admin would see
  const [pendingRegistrations, setPendingRegistrations] = useState<RegistrationRequest[]>([]);

  const handleAdminLogin = () => {
    setIsAdminAuthenticated(true);
    setRole('ADMIN');
    setActiveTab('dashboard');
  };

  const handleResidentLogin = () => {
    setIsResidentAuthenticated(true);
    setRole('RESIDENT');
    setActiveTab('res-dashboard');
  };

  const handleRegisterRequest = (data: any) => {
    const newRequest: RegistrationRequest = {
      id: Date.now().toString(),
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      block: data.block,
      apartmentNumber: `${data.block}-${data.apartmentNumber}`,
      requestDate: new Date().toLocaleDateString(),
      status: 'PENDING'
    };
    setPendingRegistrations([newRequest, ...pendingRegistrations]);
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setIsResidentAuthenticated(false);
    setRole('RESIDENT');
    setActiveTab('res-dashboard');
    setIsMenuOpen(false);
  };

  const renderContent = () => {
    if (role === 'ADMIN') {
      if (!isAdminAuthenticated) {
        return (
          <Login 
            onLoginSuccess={handleAdminLogin} 
            onCancel={() => { setRole('RESIDENT'); setActiveTab('res-dashboard'); }} 
          />
        );
      }

      switch (activeTab) {
        case 'dashboard':
          return <AdminDashboard pendingCount={pendingRegistrations.length} />;
        case 'accounting':
          return <AccountingSection />;
        case 'legal':
          return <LegalAssistant />;
        case 'apartments':
          return <ResidentsManagement />;
        case 'complaints':
          return (
            <div className="p-10 bg-white rounded-3xl border border-slate-100 text-center space-y-4">
               <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto">
                 {ICONS.Complaints}
               </div>
               <h3 className="text-xl font-bold">Centre de Réclamations</h3>
               <p className="text-slate-500 max-w-md mx-auto">Suivi des tickets de maintenance et problèmes techniques.</p>
            </div>
          );
        default:
          return <AdminDashboard pendingCount={pendingRegistrations.length} />;
      }
    }

    // Resident Role
    if (!isResidentAuthenticated) {
      return (
        <ResidentLogin 
          onLoginSuccess={handleResidentLogin} 
          onRegisterRequest={handleRegisterRequest}
          onSwitchToAdmin={() => setRole('ADMIN')}
        />
      );
    }

    return <ResidentPortal activeTab={activeTab} />;
  };

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
  };

  // Hide sidebar if not authenticated
  const isAuth = role === 'ADMIN' ? isAdminAuthenticated : isResidentAuthenticated;

  return (
    <div className="min-h-screen bg-slate-50">
      {isAuth && (
        <header className="md:hidden flex items-center justify-between bg-white px-4 py-3 border-b border-slate-200 sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              {React.cloneElement(ICONS.Dashboard, { size: 18 })}
            </div>
            <span className="font-bold text-slate-900">Syndic Elyes 2</span>
          </div>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <div className="space-y-1.5">
              <div className={`w-6 h-0.5 bg-current transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-current transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-current transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
            </div>
          </button>
        </header>
      )}

      <div className="flex">
        {isAuth && (
          <Sidebar 
            role={role} 
            activeTab={activeTab} 
            setActiveTab={handleNavClick}
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            isAuthenticated={isAuth}
            onLogout={handleLogout}
          />
        )}
        
        <main className={`flex-1 ${isAuth ? 'md:ml-64' : ''} p-6 md:p-10 min-h-screen flex flex-col`}>
          <div className="flex-1 flex flex-col">
            {renderContent()}
          </div>
        </main>
      </div>

      {isMenuOpen && isAuth && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;
