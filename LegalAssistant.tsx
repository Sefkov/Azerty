
import React, { useState } from 'react';
import { getLegalAdvice } from '../services/geminiService';
import { ICONS } from '../constants';

const LegalAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query) return;
    setLoading(true);
    const result = await getLegalAdvice(query);
    setResponse(result || 'Désolé, je ne peux pas répondre à cette question.');
    setLoading(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header>
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          {ICONS.Legal} Assistant IA Légal & Comptable
        </h2>
        <p className="text-slate-500">Expertise juridique sur la loi tunisienne et la norme NCT45 en temps réel.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <label className="text-sm font-bold text-slate-700 block">Posez votre question</label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex: Quelle est la procédure pour un propriétaire qui ne paie pas depuis 6 mois ? Comment comptabiliser le fond de réserve selon la NCT45 ?"
            className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none text-sm"
          />
          <button
            onClick={handleAsk}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-2xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
          >
            {loading ? 'Consultation en cours...' : 'Consulter l\'IA'}
          </button>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl min-h-[400px] flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            {React.cloneElement(ICONS.Legal, { size: 120 })}
          </div>
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2 relative z-10 text-blue-400">
            {ICONS.Dashboard} Réponse de l'Expert
          </h3>
          <div className="flex-1 overflow-y-auto relative z-10 leading-relaxed text-slate-300">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 text-slate-500">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p>Analyse des textes de loi tunisiens...</p>
              </div>
            ) : response ? (
              <div className="whitespace-pre-wrap text-sm leading-7">
                {response}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 italic">
                Saisissez une question pour obtenir une réponse basée sur la législation en vigueur.
              </div>
            )}
          </div>
          <div className="mt-6 p-3 bg-blue-900/30 border border-blue-800/50 rounded-xl text-[10px] text-blue-300 uppercase tracking-widest text-center font-bold">
            Généré par Gemini AI • Conforme Droit Tunisien
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalAssistant;
