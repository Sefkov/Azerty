
import React, { useState } from 'react';
import { ICONS } from '../constants';
import { Transaction } from '../types';
import { jsPDF } from 'jspdf';

interface SalaryPayment {
  id: string;
  employeeName: string;
  amount: number;
  date: string;
  monthConcerned: string;
}

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2024-05-20', description: 'Salaire Gardien Mai', amount: 850, type: 'EXPENSE', category: 'SALARY', status: 'VALIDATED' },
  { id: '2', date: '2024-05-18', description: 'Cotisation B-12 (Avril)', amount: 150, type: 'INCOME', category: 'SYNDIC_FEES', status: 'PENDING', apartmentId: 'B-12', payerName: 'Ben Ali Sarra', paymentMethod: 'Virement' },
  { id: '3', date: '2024-05-15', description: 'Réparation Ascenseur Bloc A', amount: 450, type: 'EXPENSE', category: 'MAINTENANCE', status: 'VALIDATED' },
  { id: '5', date: '2024-05-05', description: 'Facture STEG Parties Communes', amount: 320, type: 'EXPENSE', category: 'UTILITIES', status: 'VALIDATED' },
  { id: '6', date: '2024-05-22', description: 'Cotisation A-05 (Mai)', amount: 50, type: 'INCOME', category: 'SYNDIC_FEES', status: 'PENDING', apartmentId: 'A-05', payerName: 'Mansour Ahmed', paymentMethod: 'Carte Bancaire' },
];

const MOCK_SALARIES: SalaryPayment[] = [
  { id: 's1', employeeName: 'Moncef (Gardien)', amount: 850, date: '2024-05-20', monthConcerned: 'Mai 2024' },
  { id: 's2', employeeName: 'Faten (Nettoyage)', amount: 450, date: '2024-05-20', monthConcerned: 'Mai 2024' },
  { id: 's3', employeeName: 'Moncef (Gardien)', amount: 850, date: '2024-04-18', monthConcerned: 'Avril 2024' },
];

const AccountingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'GENERAL' | 'SALARIES' | 'VALIDATION'>('GENERAL');
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [filter, setFilter] = useState<'ALL' | 'INCOME' | 'EXPENSE'>('ALL');
  const [showAddSalary, setShowAddSalary] = useState(false);
  
  const [newSalary, setNewSalary] = useState({
    employeeName: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    monthConcerned: ''
  });

  const generateReceiptPDF = (t: Transaction) => {
    const doc = new jsPDF();
    const receiptNo = `REC-${t.id}-${new Date().getFullYear()}`;
    
    // Header
    doc.setFillColor(30, 64, 175); // Blue 800
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('SYNDIC ELYES 2', 105, 20, { align: 'center' });
    doc.setFontSize(10);
    doc.text('RESIDENCE ELYES 2 - TUNISIE | CONFORME NCT45', 105, 30, { align: 'center' });

    // Receipt Body
    doc.setTextColor(30, 41, 59); // Slate 900
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text('REÇU DE PAIEMENT', 105, 60, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`N° Reçu : ${receiptNo}`, 20, 75);
    doc.text(`Date d'émission : ${new Date().toLocaleDateString('fr-FR')}`, 20, 82);

    // Separator
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 90, 190, 90);

    // Resident Info
    doc.setFont("helvetica", "bold");
    doc.text('DÉTAILS DU RÉSIDENT', 20, 105);
    doc.setFont("helvetica", "normal");
    doc.text(`Nom : ${t.payerName || 'N/A'}`, 20, 115);
    doc.text(`Appartement : ${t.apartmentId || 'N/A'}`, 20, 122);
    doc.text(`Désignation : ${t.description}`, 20, 129);

    // Payment Info
    doc.setFont("helvetica", "bold");
    doc.text('DÉTAILS DU PAIEMENT', 120, 105);
    doc.setFont("helvetica", "normal");
    doc.text(`Mode : ${t.paymentMethod || 'Espèces'}`, 120, 115);
    doc.text(`Date paiement : ${t.date}`, 120, 122);
    
    doc.setFillColor(248, 250, 252);
    doc.rect(120, 135, 70, 20, 'F');
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text('TOTAL PAYÉ', 125, 143);
    doc.setTextColor(16, 185, 129); // Emerald 500
    doc.text(`${t.amount.toFixed(3)} DT`, 185, 150, { align: 'right' });

    // Footer
    doc.setDrawColor(226, 232, 240);
    doc.line(20, 240, 190, 240);
    doc.setTextColor(148, 163, 184); // Slate 400
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.text('Ce document est généré automatiquement par la plateforme Syndic Elyes 2 et fait office de preuve de paiement.', 105, 250, { align: 'center' });
    doc.text('Conformité Norme Comptable Tunisienne NCT45.', 105, 255, { align: 'center' });

    // Stamp simulation
    doc.setDrawColor(30, 64, 175);
    doc.setLineWidth(1);
    doc.ellipse(160, 200, 25, 15);
    doc.setTextColor(30, 64, 175);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text('VALIDÉ PAR', 160, 198, { align: 'center' });
    doc.text('LE SYNDIC', 160, 203, { align: 'center' });

    doc.save(`Recu_${t.apartmentId}_${t.id}.pdf`);
  };

  const handleValidatePayment = (id: string) => {
    const transaction = transactions.find(t => t.id === id);
    if (!transaction) return;

    setTransactions(prev => prev.map(t => 
      t.id === id ? { ...t, status: 'VALIDATED' } : t
    ));

    // Auto-generate PDF
    generateReceiptPDF(transaction);
    alert("Paiement validé ! Le reçu PDF a été généré et téléchargé.");
  };

  const handleAddSalary = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Salaire de ${newSalary.amount} DT pour ${newSalary.employeeName} enregistré.`);
    setShowAddSalary(false);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Comptabilité & Finances</h2>
          <p className="text-slate-500">Gestion des charges et validation des paiements (NCT45)</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button 
            onClick={() => setActiveTab('GENERAL')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'GENERAL' ? 'bg-blue-600 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {ICONS.Accounting} Général
          </button>
          <button 
            onClick={() => setActiveTab('VALIDATION')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'VALIDATION' ? 'bg-emerald-600 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Paiements en attente
            </div>
          </button>
          <button 
            onClick={() => setActiveTab('SALARIES')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'SALARIES' ? 'bg-amber-600 text-white shadow-md' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            Gestion Salaires
          </button>
        </div>
      </header>

      {activeTab === 'GENERAL' ? (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex bg-slate-100 p-1 rounded-xl">
              {(['ALL', 'INCOME', 'EXPENSE'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    filter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {f === 'ALL' ? 'Tous' : f === 'INCOME' ? 'Recettes' : 'Dépenses'}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Montant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactions.filter(t => filter === 'ALL' || t.type === filter).map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-600">{t.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-full ${t.type === 'INCOME' ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                          {t.type === 'INCOME' ? ICONS.Income : ICONS.Expense}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-slate-900">{t.description}</span>
                          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{t.category.replace('_', ' ')}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        t.status === 'VALIDATED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {t.status === 'VALIDATED' ? 'VALIDÉ' : 'EN ATTENTE'}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm font-bold text-right ${t.type === 'INCOME' ? 'text-emerald-600' : 'text-slate-900'}`}>
                      {t.type === 'INCOME' ? '+' : '-'}{t.amount.toFixed(3)} DT
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : activeTab === 'VALIDATION' ? (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Paiements à valider (Recettes)</h3>
              <p className="text-slate-500 text-xs mt-1">Validez les paiements des résidents pour générer automatiquement les reçus PDF.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Résident</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Appartement</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Mode</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Montant</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {transactions.filter(t => t.type === 'INCOME' && t.status === 'PENDING').map((t) => (
                    <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-900 text-sm">{t.payerName}</td>
                      <td className="px-6 py-4 text-sm font-bold text-blue-600">{t.apartmentId}</td>
                      <td className="px-6 py-4">
                         <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-1 rounded-lg">{t.paymentMethod}</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-right text-emerald-600">{t.amount.toFixed(3)} DT</td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => handleValidatePayment(t.id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 flex items-center gap-2 ml-auto"
                        >
                          {ICONS.Legal} Valider & Reçu
                        </button>
                      </td>
                    </tr>
                  ))}
                  {transactions.filter(t => t.type === 'INCOME' && t.status === 'PENDING').length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-20 text-center text-slate-400 italic">
                        Aucun paiement en attente de validation.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-bold text-slate-900">Historique des Salaires</h3>
                  <button 
                    onClick={() => setShowAddSalary(true)}
                    className="text-sm bg-blue-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                  >
                    {ICONS.Add} Nouveau Salaire
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Employé</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Mois</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date Paiement</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Montant</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {MOCK_SALARIES.map((s) => (
                        <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 font-semibold text-slate-900 text-sm">{s.employeeName}</td>
                          <td className="px-6 py-4 text-sm text-blue-600 font-medium">{s.monthConcerned}</td>
                          <td className="px-6 py-4 text-sm text-slate-500">{s.date}</td>
                          <td className="px-6 py-4 text-sm font-bold text-right text-slate-900">{s.amount.toFixed(3)} DT</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <div className="p-2 bg-blue-600 rounded-lg">
                    {ICONS.Accounting}
                  </div>
                  Récapitulatif Mensuel
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                    <span className="text-slate-400 text-sm">Total Salaires Mai</span>
                    <span className="font-bold">1,300 DT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddSalary && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">Enregistrer un Salaire</h3>
              <button onClick={() => setShowAddSalary(false)} className="text-slate-400 hover:text-slate-600 transition-colors">✕</button>
            </div>
            
            <form onSubmit={handleAddSalary} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1.5 ml-1">
                  Employé <span className="text-rose-500">*</span>
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Moncef (Gardien)"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none" 
                  value={newSalary.employeeName}
                  onChange={e => setNewSalary({...newSalary, employeeName: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1.5 ml-1">
                    Montant (DT) <span className="text-rose-500">*</span>
                  </label>
                  <input 
                    type="number" 
                    required
                    step="0.001"
                    placeholder="0.000"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none" 
                    value={newSalary.amount}
                    onChange={e => setNewSalary({...newSalary, amount: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1.5 ml-1">
                    Date Paiement <span className="text-rose-500">*</span>
                  </label>
                  <input 
                    type="date" 
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none" 
                    value={newSalary.date}
                    onChange={e => setNewSalary({...newSalary, date: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1.5 ml-1">
                  Mois Concerné <span className="text-rose-500">*</span>
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Mai 2024"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none" 
                  value={newSalary.monthConcerned}
                  onChange={e => setNewSalary({...newSalary, monthConcerned: e.target.value})}
                />
              </div>

              <div className="text-[9px] font-bold text-rose-400 uppercase tracking-widest text-right">
                * Tous les champs sont obligatoires
              </div>

              <div className="pt-2 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowAddSalary(false)}
                  className="flex-1 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-2xl transition-colors"
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountingSection;
