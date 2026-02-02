
import React, { useState, useRef } from 'react';
import { ICONS, BLOCKS } from '../constants';
import { Resident } from '../types';

const MOCK_RESIDENTS: Resident[] = [
  { id: '1', firstName: 'Ahmed', lastName: 'Mansour', apartmentNumber: 'A-01', phone: '+216 22 123 456', email: 'ahmed.mansour@email.tn', block: 'A' },
  { id: '2', firstName: 'Sarra', lastName: 'Ben Ali', apartmentNumber: 'B-12', phone: '+216 55 987 654', email: 'sarra.benali@email.tn', block: 'B' },
  { id: '3', firstName: 'Mohamed', lastName: 'Trabelsi', apartmentNumber: 'C-05', phone: '+216 98 456 789', email: 'mohamed.trabelsi@email.tn', block: 'C' },
];

const ResidentsManagement: React.FC = () => {
  const [residents, setResidents] = useState<Resident[]>(MOCK_RESIDENTS);
  const [search, setSearch] = useState('');
  const [selectedBlockFilter, setSelectedBlockFilter] = useState('Tous');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New resident form state
  const [newResident, setNewResident] = useState({
    firstName: '',
    lastName: '',
    block: 'A',
    apartmentNumber: '',
    phone: '',
    email: '',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n');
      const newResidents: Resident[] = lines
        .slice(1)
        .filter((line) => line.trim() !== '')
        .map((line, index) => {
          const [lastName, firstName, aptNum, phone, email] = line.split(',').map((s) => s.trim());
          const block = aptNum ? aptNum.split('-')[0].toUpperCase() : 'Inconnu';
          return {
            id: `csv-${Date.now()}-${index}`,
            lastName: lastName || 'Inconnu',
            firstName: firstName || '',
            apartmentNumber: aptNum || 'N/A',
            phone: phone || 'N/A',
            email: email || '',
            block: block,
          };
        });

      setResidents((prev) => [...prev, ...newResidents]);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const downloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8,Nom,Prenom,N°Appart,Telephone,Email\nBen Salah,Mohamed,A-05,22111333,mohamed@email.tn\nTrabelsi,Sarra,B-12,55444666,sarra@email.tn";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "template_residents.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer ce résident ?')) {
      setResidents(residents.filter(r => r.id !== id));
    }
  };

  const handleAddResident = (e: React.FormEvent) => {
    e.preventDefault();
    const fullAptNumber = `${newResident.block}-${newResident.apartmentNumber.padStart(2, '0')}`;
    const resident: Resident = {
      id: Date.now().toString(),
      firstName: newResident.firstName,
      lastName: newResident.lastName,
      apartmentNumber: fullAptNumber,
      phone: newResident.phone,
      email: newResident.email,
      block: newResident.block
    };
    setResidents([resident, ...residents]);
    setShowAddModal(false);
    setNewResident({ firstName: '', lastName: '', block: 'A', apartmentNumber: '', phone: '', email: '' });
  };

  const filteredResidents = residents.filter((r) => {
    const searchTerm = search.toLowerCase();
    const matchesSearch =
      r.lastName.toLowerCase().includes(searchTerm) ||
      r.firstName.toLowerCase().includes(searchTerm) ||
      r.apartmentNumber.toLowerCase().includes(searchTerm) ||
      r.phone.includes(searchTerm) ||
      (r.email && r.email.toLowerCase().includes(searchTerm));

    const matchesBlock = selectedBlockFilter === 'Tous' || r.block === selectedBlockFilter;

    return matchesSearch && matchesBlock;
  });

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gestion des Résidents</h2>
          <p className="text-slate-500">Affectation des résidents aux 141 appartements</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".csv"
            className="hidden"
          />
          <button
            onClick={downloadTemplate}
            className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            {ICONS.Report} Modèle CSV
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
          >
            {ICONS.Upload} Importer CSV
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-700 shadow-md transition-all"
          >
            {ICONS.Add} Nouveau Résident
          </button>
        </div>
      </header>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            {ICONS.Residents}
          </div>
          <div>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Résidents Actifs</p>
            <h4 className="text-xl font-bold text-slate-900">{residents.length}</h4>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            {ICONS.Dashboard}
          </div>
          <div>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Logements Occupés</p>
            <h4 className="text-xl font-bold text-slate-900">{new Set(residents.map(r => r.apartmentNumber)).size} / 141</h4>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            {ICONS.Alerts}
          </div>
          <div>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Vacance Immobilière</p>
            <h4 className="text-xl font-bold text-slate-900">{141 - new Set(residents.map(r => r.apartmentNumber)).size} unités</h4>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Rechercher par nom, email, téléphone ou appartement..."
            className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl overflow-x-auto no-scrollbar scroll-smooth">
          {['Tous', ...BLOCKS].map((b) => (
            <button
              key={b}
              onClick={() => setSelectedBlockFilter(b)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                selectedBlockFilter === b
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {b === 'Tous' ? 'Tous' : `Bloc ${b}`}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Localisation</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Résident Affecté</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Coordonnées</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredResidents.length > 0 ? (
                filteredResidents.map((r) => (
                  <tr key={r.id} className="group hover:bg-slate-50/80 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col">
                           <div className="px-2.5 py-1 bg-blue-600 text-white rounded-lg font-bold text-xs inline-block shadow-sm shadow-blue-200 mb-1">
                             Appartement {r.apartmentNumber}
                           </div>
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                             Immeuble • Bloc {r.block}
                           </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900">
                          {r.lastName.toUpperCase()} {r.firstName}
                        </span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          <span className="text-[10px] font-semibold text-slate-500">Statut: Occupant</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <span className="p-1 bg-slate-50 border border-slate-100 rounded-lg text-slate-400">
                            {React.cloneElement(ICONS.Payment, { size: 12 })}
                          </span>
                          {r.phone}
                        </div>
                        {r.email && (
                          <div className="flex items-center gap-2">
                            <span className="p-1 bg-slate-50 border border-slate-100 rounded-lg text-slate-400">
                              {React.cloneElement(ICONS.Complaints, { size: 12 })}
                            </span>
                            <span className="text-xs truncate max-w-[150px]">{r.email}</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                          {ICONS.Settings}
                        </button>
                        <button 
                          onClick={() => handleDelete(r.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                        >
                          {React.cloneElement(ICONS.Logout, { size: 20 })}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-32 text-center">
                    <div className="flex flex-col items-center gap-4 text-slate-300">
                      <div className="p-6 bg-slate-50 rounded-full">
                        {React.cloneElement(ICONS.Residents, { size: 48 })}
                      </div>
                      <div className="space-y-1">
                        <p className="text-slate-900 font-bold">Aucun résident trouvé</p>
                        <p className="text-sm text-slate-400">Essayez de modifier vos filtres ou d'importer un fichier.</p>
                      </div>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="text-blue-600 text-xs font-bold hover:underline bg-blue-50 px-4 py-2 rounded-full"
                      >
                        Importer un fichier CSV
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-xl">
                  {ICONS.Add}
                </div>
                <h3 className="text-xl font-bold text-slate-900">Affectation Résident</h3>
              </div>
              <button 
                onClick={() => setShowAddModal(false)} 
                className="text-slate-400 hover:text-slate-600 p-2"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleAddResident} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1.5 ml-1">
                    Nom <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Ben Salah"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                    value={newResident.lastName}
                    onChange={(e) => setNewResident({ ...newResident, lastName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase block mb-1.5 ml-1">
                    Prénom <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Mohamed"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                    value={newResident.firstName}
                    onChange={(e) => setNewResident({ ...newResident, firstName: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Association à l'appartement</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-500 block mb-1.5 ml-1">
                      Bloc <span className="text-rose-500">*</span>
                    </label>
                    <select
                      required
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none appearance-none"
                      value={newResident.block}
                      onChange={(e) => setNewResident({ ...newResident, block: e.target.value })}
                    >
                      {BLOCKS.map(b => <option key={b} value={b}>Bloc {b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-500 block mb-1.5 ml-1">
                      N° Porte <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="01"
                      min="1"
                      className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                      value={newResident.apartmentNumber}
                      onChange={(e) => setNewResident({ ...newResident, apartmentNumber: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1.5 ml-1">
                  Numéro de Téléphone <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+216 -- --- ---"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                  value={newResident.phone}
                  onChange={(e) => setNewResident({ ...newResident, phone: e.target.value })}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1.5 ml-1">
                  Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="exemple@email.tn"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                  value={newResident.email}
                  onChange={(e) => setNewResident({ ...newResident, email: e.target.value })}
                />
              </div>

              <div className="text-[9px] font-bold text-rose-400 uppercase tracking-widest text-right">
                * Tous les champs sont obligatoires
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 text-slate-600 font-bold hover:bg-slate-50 rounded-2xl transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-start gap-4">
        <div className="text-blue-600 mt-0.5">
          {ICONS.Legal}
        </div>
        <div>
          <h4 className="text-blue-900 text-sm font-bold mb-1">Localisation précise</h4>
          <p className="text-blue-700/80 text-xs leading-relaxed">
            Chaque résident doit être rattaché à une unité immobilière spécifique (Bloc A à I) pour assurer le calcul correct des millièmes de charges conformément au règlement de copropriété.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResidentsManagement;
