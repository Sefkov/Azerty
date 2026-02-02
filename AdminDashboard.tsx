
import React from 'react';
import { ICONS } from '../constants';

interface AdminDashboardProps {
  pendingCount?: number;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ pendingCount = 12 }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Tableau de Bord Syndic</h2>
          <p className="text-slate-500 mt-1">Gérez vos 141 appartements et finances (NCT45)</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-200">
          {ICONS.Add} Nouvelle Recette
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Trésorerie Actuelle', value: '24,300 DT', sub: '+8% ce mois', icon: ICONS.Accounting, color: 'blue' },
          { label: 'Recettes (Mai)', value: '5,900 DT', sub: '92% de recouvrement', icon: ICONS.Income, color: 'emerald' },
          { label: 'Dépenses (Mai)', value: '4,500 DT', sub: 'Salaires & Entretien', icon: ICONS.Expense, color: 'rose' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                {stat.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full bg-${stat.color}-50 text-${stat.color}-600`}>
                {stat.sub}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6">État de Recouvrement par Secteur</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-slate-600 text-sm font-medium">Blocs A, B, C</span>
              <span className="text-emerald-600 text-sm font-bold">98% Payé</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[98%]"></div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-slate-600 text-sm font-medium">Blocs D, E, F</span>
              <span className="text-amber-600 text-sm font-bold">85% Payé</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full w-[85%]"></div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-slate-600 text-sm font-medium">Blocs G, H, I</span>
              <span className="text-rose-600 text-sm font-bold">72% Payé</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-rose-500 h-full w-[72%]"></div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <div className="text-blue-400">{ICONS.Alerts}</div>
              Points d'attention
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Vérifiez les impayés du Bloc G. Trois propriétaires n'ont pas régularisé leur situation depuis plus de 60 jours.
            </p>
          </div>
          <div className="space-y-3">
             <div className="bg-slate-800 p-4 rounded-xl flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-900/50 flex items-center justify-center text-blue-400">
                  {ICONS.Residents}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Inscriptions</p>
                  <p className="text-sm font-bold">{pendingCount} demande(s) à valider</p>
                </div>
             </div>
             <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2">
               {ICONS.Add} Gérer les accès
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
