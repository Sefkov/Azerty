
import React from 'react';
import { ICONS } from '../constants';
import { Role } from '../types';

interface SidebarProps {
  role: Role;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  role, 
  activeTab, 
  setActiveTab, 
  isOpen, 
  onClose, 
  isAuthenticated,
  onLogout 
}) => {
  const adminLinks = [
    { id: 'dashboard', label: 'Tableau de bord', icon: ICONS.Dashboard },
    { id: 'accounting', label: 'Comptabilité', icon: ICONS.Accounting },
    { id: 'apartments', label: 'Résidents', icon: ICONS.Residents },
    { id: 'complaints', label: 'Réclamations', icon: ICONS.Complaints },
    { id: 'legal', label: 'Assistance IA', icon: ICONS.Legal },
  ];

  const residentLinks = [
    { id: 'res-dashboard', label: 'Mon Espace', icon: ICONS.Dashboard },
    { id: 'payments', label: 'Paiements', icon: ICONS.Payment },
    { id: 'receipts', label: 'Reçus de paiement', icon: ICONS.Report },
    { id: 'complaints', label: 'Réclamations', icon: ICONS.Complaints },
  ];

  // If on admin role but not auth, show limited or no links to prevent confusion
  const showAdminLinks = role === 'ADMIN' && isAuthenticated;
  const links = showAdminLinks ? adminLinks : residentLinks;

  return (
    <aside className={`
      w-64 bg-white border-r border-slate-200 h-screen fixed left-0 top-0 text-slate-900 p-6 flex flex-col z-50 transition-transform duration-300
      ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-200">
            {React.cloneElement(ICONS.Dashboard, { size: 20 })}
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">Syndic Elyes 2</h1>
        </div>
        {isOpen && (
          <button onClick={onClose} className="md:hidden p-2 text-slate-400 hover:text-slate-600">
            ✕
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => setActiveTab(link.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-sm ${
              activeTab === link.id 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <span className={activeTab === link.id ? 'text-blue-600' : 'text-slate-400'}>
              {link.icon}
            </span>
            {link.label}
          </button>
        ))}
        
        {!showAdminLinks && role === 'ADMIN' && (
          <div className="p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
              Veuillez vous connecter pour accéder aux outils
            </p>
          </div>
        )}
      </nav>

      <div className="pt-6 border-t border-slate-100">
        {isAuthenticated ? (
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors font-semibold text-sm"
          >
            {ICONS.Logout}
            Déconnexion Admin
          </button>
        ) : (
          <div className="px-4 py-3 text-[10px] font-bold text-slate-300 uppercase tracking-widest text-center">
            v1.0.2 • NCT45
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
