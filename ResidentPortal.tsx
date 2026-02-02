
import React, { useState, useRef } from 'react';
import { ICONS } from '../constants';
import { jsPDF } from 'jspdf';

interface ResidentPortalProps {
  activeTab?: string;
}

const ResidentPortal: React.FC<ResidentPortalProps> = ({ activeTab = 'res-dashboard' }) => {
  const [showPayment, setShowPayment] = useState(false);
  const [showComplaintModal, setShowComplaintModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'TRANSFER' | 'CASH'>('CARD');
  const [monthsToPay, setMonthsToPay] = useState(1);
  const [selectedPhotos, setSelectedPhotos] = useState<File[]>([]);
  const [transferProof, setTransferProof] = useState<File | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const transferFileInputRef = useRef<HTMLInputElement>(null);
  
  const monthlyFee = 50.000;

  // Mock de mois impayés (débutant à Mai 2024 pour l'exemple)
  const pendingMonths = [
    { name: 'Mai 2024', status: 'Dû', amount: 50.000 },
    { name: 'Juin 2024', status: 'À venir', amount: 50.000 },
    { name: 'Juillet 2024', status: 'À venir', amount: 50.000 },
    { name: 'Août 2024', status: 'À venir', amount: 50.000 },
    { name: 'Septembre 2024', status: 'À venir', amount: 50.000 },
  ];

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const monthsNames = getMonthList(monthsToPay).join(', ');
    if (paymentMethod === 'CARD') {
      alert(`Paiement par Carte de ${(monthsToPay * monthlyFee).toFixed(3)} DT pour les mois : ${monthsNames} simulé avec succès !`);
    } else if (paymentMethod === 'TRANSFER') {
      const proofMsg = transferProof ? ` avec justificatif (${transferProof.name})` : " sans justificatif joint";
      alert(`Instruction de virement enregistrée pour ${(monthsToPay * monthlyFee).toFixed(3)} DT (${monthsNames})${proofMsg}.`);
    } else {
      alert(`Demande de paiement en espèces pour ${monthsToPay} mois enregistrée.`);
    }
    setShowPayment(false);
    setMonthsToPay(1);
    setTransferProof(null);
  };

  const generateReceiptPDF = (p: any) => {
    const doc = new jsPDF();
    const receiptNo = `REC-RES-${Math.floor(Math.random() * 10000)}-2024`;
    
    doc.setFillColor(30, 64, 175);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('SYNDIC ELYES 2', 105, 20, { align: 'center' });
    doc.setFontSize(10);
    doc.text('REÇU RÉSIDENT - CONFORME NCT45', 105, 30, { align: 'center' });

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text('REÇU DE PAIEMENT RÉSIDENT', 105, 60, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`N° Reçu : ${receiptNo}`, 20, 75);
    doc.text(`Date d'émission : ${new Date().toLocaleDateString('fr-FR')}`, 20, 82);

    doc.setDrawColor(226, 232, 240);
    doc.line(20, 90, 190, 90);

    doc.setFont("helvetica", "bold");
    doc.text('DÉTAILS DU RÉSIDENT', 20, 105);
    doc.setFont("helvetica", "normal");
    doc.text('Nom : Ben Ali Sarra', 20, 115);
    doc.text('Appartement : B-12', 20, 122);
    doc.text(`Désignation : Cotisation ${p.period}`, 20, 129);

    doc.setFont("helvetica", "bold");
    doc.text('RÈGLEMENT', 120, 105);
    doc.setFont("helvetica", "normal");
    doc.text(`Montant : ${p.amount} DT`, 120, 115);
    doc.text(`Date Paiement : ${p.date}`, 120, 122);
    
    doc.setFillColor(248, 250, 252);
    doc.rect(20, 240, 170, 30, 'F');
    doc.setFontSize(8);
    doc.text('Document certifié pour faire valoir ce que de droit.', 105, 255, { align: 'center' });

    doc.save(`Recu_B12_${p.period.replace(' ', '_')}.pdf`);
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Réclamation envoyée avec ${selectedPhotos.length} photo(s).`);
    setShowComplaintModal(false);
    setSelectedPhotos([]);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setSelectedPhotos(prev => [...prev, ...files]);
    }
  };

  const removePhoto = (index: number) => {
    setSelectedPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleTransferProofChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setTransferProof(e.target.files[0]);
    }
  };

  const getMonthList = (count: number) => {
    const months = [];
    const startDate = new Date(2024, 4, 1); // Mai 2024 (0-indexed month 4 = Mai)
    for (let i = 0; i < count; i++) {
      const d = new Date(startDate.getFullYear(), startDate.getMonth() + i, 1);
      months.push(
        new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' }).format(d)
      );
    }
    return months;
  };

  const incrementMonths = () => setMonthsToPay(prev => Math.min(24, prev + 1));
  const decrementMonths = () => setMonthsToPay(prev => Math.max(1, prev - 1));

  if (activeTab === 'receipts') {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <header>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Mes Reçus de Paiement</h2>
          <p className="text-slate-500 mt-1">Consultez et téléchargez vos justificatifs officiels (NCT45)</p>
        </header>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">N° Document</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Période Réglée</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date de Validation</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { id: '2024-001', period: 'Avril 2024', date: '05/04/2024', amount: '50.000' },
                  { id: '2024-002', period: 'Mars 2024', date: '02/03/2024', amount: '50.000' },
                  { id: '2024-003', period: 'Février 2024', date: '10/02/2024', amount: '50.000' },
                ].map((p, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">#{p.id}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{p.period}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{p.date}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => generateReceiptPDF(p)}
                        className="text-blue-600 hover:text-blue-700 font-bold text-xs flex items-center justify-end gap-2 ml-auto p-2 bg-blue-50 rounded-xl"
                      >
                        <span className="hidden sm:inline">Télécharger PDF</span>
                        {ICONS.Report}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Mon Espace Résident</h2>
          <p className="text-slate-500 mt-1">Appartement <span className="font-bold text-blue-600">B-12</span> • Bloc B</p>
        </div>
        <div className="flex gap-3">
           <button 
            onClick={() => setShowComplaintModal(true)}
            className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm"
          >
            {ICONS.Complaints} Réclamation
          </button>
          <button 
            onClick={() => setShowPayment(true)}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-200"
          >
            {ICONS.Payment} Payer Cotisation
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Cotisation Mensuelle</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-1">{monthlyFee.toFixed(3)} DT</h3>
          <p className="text-slate-400 text-[10px] mt-2 font-medium">Révision annuelle selon AG</p>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-rose-500 text-xs font-bold uppercase tracking-widest">Total Impayé</p>
          <h3 className="text-3xl font-bold text-rose-600 mt-1">50.000 DT</h3>
          <p className="text-rose-400 text-[10px] mt-2 font-medium">1 mois de retard (Mai 2024)</p>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Réclamations</p>
          <h3 className="text-3xl font-bold text-amber-600 mt-1">1</h3>
          <p className="text-slate-400 text-[10px] mt-2 font-medium">Statut: En cours de traitement</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-900">Mois à payer</h3>
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase">Échéances en attente</span>
            </div>
            <div className="divide-y divide-slate-50">
              {pendingMonths.slice(0, 3).map((m, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${m.status === 'Dû' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'}`}>
                      {m.name.substring(0, 3)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm capitalize">{m.name}</p>
                      <p className={`text-[10px] font-bold uppercase tracking-tighter ${m.status === 'Dû' ? 'text-rose-500' : 'text-slate-400'}`}>{m.status}</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <span className="font-bold text-slate-900 text-sm">{m.amount.toFixed(3)} DT</span>
                    <button 
                      onClick={() => {
                        setMonthsToPay(idx + 1);
                        setShowPayment(true);
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    >
                      {ICONS.Payment}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
             <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
               <div className="p-2 bg-blue-600 rounded-lg">
                 {ICONS.Legal}
               </div>
               Note du Syndic
             </h3>
             <div className="space-y-4">
                <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "Veuillez régulariser votre cotisation du mois de Mai. Merci."
                  </p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Règlement Cotisation</h3>
              <button onClick={() => setShowPayment(false)} className="text-slate-400 hover:text-slate-600 transition-colors p-2 bg-slate-50 rounded-full">✕</button>
            </div>
            
            <form onSubmit={handlePaymentSubmit} className="space-y-6">
              {/* Counter Section */}
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Nombre de mois à régler</label>
                <div className="bg-slate-50 border border-slate-100 p-2 rounded-3xl flex items-center justify-between gap-4">
                  <button 
                    type="button" 
                    onClick={decrementMonths} 
                    className="w-14 h-14 flex items-center justify-center bg-white border border-slate-200 rounded-2xl text-slate-900 font-bold shadow-sm hover:bg-slate-100 active:scale-95 transition-all text-xl"
                  >
                    -
                  </button>
                  <div className="flex-1 text-center">
                    <span className="text-3xl font-black text-blue-600 block">{monthsToPay}</span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mois sélectionné(s)</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={incrementMonths} 
                    className="w-14 h-14 flex items-center justify-center bg-white border border-slate-200 rounded-2xl text-slate-900 font-bold shadow-sm hover:bg-slate-100 active:scale-95 transition-all text-xl"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Dynamic Month List Display */}
              <div className="bg-blue-50/50 rounded-3xl p-5 border border-blue-100/50">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Détail des échéances</span>
                  <span className="text-xs font-black text-blue-600">{(monthsToPay * monthlyFee).toFixed(3)} DT</span>
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                  {getMonthList(monthsToPay).map((m, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-blue-100/30 shadow-sm animate-in slide-in-from-left duration-300" style={{ animationDelay: `${idx * 50}ms` }}>
                      <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                        {idx + 1}
                      </div>
                      <span className="text-sm font-bold text-slate-700 capitalize">{m}</span>
                      <span className="ml-auto text-[10px] font-bold text-slate-400">{monthlyFee.toFixed(3)} DT</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Mode de paiement</label>
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    type="button" 
                    onClick={() => setPaymentMethod('CARD')} 
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${paymentMethod === 'CARD' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                  >
                    <div className={paymentMethod === 'CARD' ? 'text-blue-600' : 'text-slate-400'}>{ICONS.Payment}</div>
                    <span className="text-[10px] font-bold uppercase">Carte</span>
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setPaymentMethod('TRANSFER')} 
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${paymentMethod === 'TRANSFER' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                  >
                    <div className={paymentMethod === 'TRANSFER' ? 'text-blue-600' : 'text-slate-400'}>{ICONS.Accounting}</div>
                    <span className="text-[10px] font-bold uppercase">Virement</span>
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setPaymentMethod('CASH')} 
                    className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${paymentMethod === 'CASH' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                  >
                    <div className={paymentMethod === 'CASH' ? 'text-blue-600' : 'text-slate-400'}>{ICONS.Residents}</div>
                    <span className="text-[10px] font-bold uppercase">Espèces</span>
                  </button>
                </div>
              </div>

              {/* Conditional Content based on Method */}
              <div className="min-h-[100px]">
                {paymentMethod === 'CARD' && (
                  <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                    <input required type="text" placeholder="Numéro de carte" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium" />
                    <div className="grid grid-cols-2 gap-4">
                      <input required type="text" placeholder="MM/YY" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium" />
                      <input required type="password" placeholder="CVV" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium" />
                    </div>
                  </div>
                )}

                {paymentMethod === 'TRANSFER' && (
                  <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                    <div className="p-4 bg-amber-50 border border-amber-100 rounded-[2rem]">
                      <p className="text-[10px] font-black text-amber-800 uppercase tracking-widest mb-2 text-center">RIB SYNDIC ELYES 2</p>
                      <p className="font-mono text-sm text-amber-900 select-all text-center">TN59 1234 5678 9012 3456 7890</p>
                    </div>
                    <div 
                      onClick={() => transferFileInputRef.current?.click()} 
                      className="border-2 border-dashed border-slate-200 bg-slate-50 rounded-[2rem] p-6 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all group"
                    >
                      <input type="file" ref={transferFileInputRef} onChange={handleTransferProofChange} accept="image/*" className="hidden" />
                      <div className="flex flex-col items-center gap-1">
                        <div className="text-slate-400 group-hover:text-blue-600 transition-colors">{ICONS.Upload}</div>
                        <p className="text-xs font-bold text-slate-600 group-hover:text-blue-700">Attacher la preuve de virement</p>
                      </div>
                    </div>
                    {transferProof && (
                      <div className="px-4 py-2 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-xl border border-emerald-100 flex items-center justify-between">
                        <span className="truncate">{transferProof.name}</span>
                        <button type="button" onClick={() => setTransferProof(null)} className="ml-2">✕</button>
                      </div>
                    )}
                  </div>
                )}
                
                {paymentMethod === 'CASH' && (
                  <div className="p-6 bg-slate-50 border border-slate-100 rounded-[2rem] text-center animate-in slide-in-from-top-2 duration-300">
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">
                      Veuillez préparer la somme de <span className="font-bold text-slate-900">{(monthsToPay * monthlyFee).toFixed(3)} DT</span> et vous présenter au bureau de l'administration du syndic.
                    </p>
                  </div>
                )}
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 transform active:scale-[0.98] transition-all"
              >
                Confirmer le règlement
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Complaint Modal with Improved Photo Upload Area */}
      {showComplaintModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg p-8 shadow-2xl animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                  {ICONS.Complaints}
                </div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Nouvelle Réclamation</h3>
              </div>
              <button onClick={() => setShowComplaintModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors p-2 bg-slate-50 rounded-full">✕</button>
            </div>
            
            <form onSubmit={handleComplaintSubmit} className="space-y-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 ml-1">Sujet / Titre</label>
                <input 
                  required 
                  type="text" 
                  placeholder="Ex: Infiltration plafond, Panne ascenseur..." 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium" 
                />
              </div>
              
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 ml-1">Description détaillée</label>
                <textarea 
                  required 
                  rows={4} 
                  placeholder="Décrivez précisément le problème rencontré pour une intervention rapide..." 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium resize-none" 
                />
              </div>

              {/* Photo Upload Zone */}
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2 ml-1">Photos / Preuves visuelles</label>
                <div 
                  onClick={() => fileInputRef.current?.click()} 
                  className="border-2 border-dashed border-slate-200 bg-slate-50 rounded-[2rem] p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all group relative overflow-hidden"
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handlePhotoChange} 
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                  />
                  <div className="flex flex-col items-center gap-3">
                    <div className="p-4 bg-white rounded-2xl shadow-sm text-slate-400 group-hover:text-blue-600 transition-colors">
                      {React.cloneElement(ICONS.Upload, { size: 32 })}
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-700">Cliquez pour ajouter des photos</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">Formats acceptés: JPG, PNG • Max 5 Mo</p>
                    </div>
                  </div>
                </div>

                {/* Selected Photos List */}
                {selectedPhotos.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {selectedPhotos.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-blue-50 border border-blue-100 rounded-xl animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                            {ICONS.Report}
                          </div>
                          <span className="text-[10px] font-bold text-blue-700 truncate">{file.name}</span>
                        </div>
                        <button 
                          type="button" 
                          onClick={(e) => { e.stopPropagation(); removePhoto(idx); }} 
                          className="p-1 hover:bg-rose-100 hover:text-rose-600 text-slate-400 rounded-full transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100/50 flex items-start gap-3">
                <div className="text-amber-500 shrink-0">{ICONS.Alerts}</div>
                <p className="text-[10px] text-amber-700 font-bold leading-relaxed">
                  Votre réclamation sera transmise instantanément au syndic et aux prestataires de maintenance concernés.
                </p>
              </div>

              <button 
                type="submit" 
                className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-black transform active:scale-[0.98] transition-all"
              >
                Envoyer la réclamation
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResidentPortal;
