
import React, { useState } from 'react';
import { ICONS, BLOCKS } from '../constants';

interface ResidentLoginProps {
  onLoginSuccess: () => void;
  onRegisterRequest: (data: any) => void;
  onSwitchToAdmin?: () => void;
}

const ResidentLogin: React.FC<ResidentLoginProps> = ({ onLoginSuccess, onRegisterRequest, onSwitchToAdmin }) => {
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    block: 'A',
    apartmentNumber: '',
    phone: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      if (mode === 'LOGIN') {
        // Simulation login resident (demo: test@test.tn / test)
        onLoginSuccess();
      } else {
        onRegisterRequest(formData);
        alert("Votre demande d'inscription a été envoyée au syndic pour validation.");
        setMode('LOGIN');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-blue-900/10 p-10 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-50 rounded-full blur-3xl opacity-60"></div>
        
        <div className="relative z-10 text-center mb-8">
          <div className="inline-flex items-center justify-center p-4 bg-blue-600 rounded-3xl text-white shadow-xl shadow-blue-200 mb-6 transform -rotate-3">
            {React.cloneElement(ICONS.Residents, { size: 32 })}
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
            {mode === 'LOGIN' ? 'Espace Résident' : 'Inscription'}
          </h2>
          <p className="text-slate-500 font-medium text-sm">Portail Syndic Elyes 2</p>
        </div>

        <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-8 relative z-10">
          <button 
            onClick={() => setMode('LOGIN')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${mode === 'LOGIN' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Connexion
          </button>
          <button 
            onClick={() => setMode('REGISTER')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${mode === 'REGISTER' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Créer un compte
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          {mode === 'REGISTER' && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 ml-1">
                  Nom <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text" required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium"
                  value={formData.lastName}
                  onChange={e => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 ml-1">
                  Prénom <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text" required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium"
                  value={formData.firstName}
                  onChange={e => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 ml-1">
              Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email" required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium"
              placeholder="votre@email.tn"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {mode === 'REGISTER' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 ml-1">
                    Bloc <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium"
                    value={formData.block}
                    onChange={e => setFormData({...formData, block: e.target.value})}
                  >
                    {BLOCKS.map(b => <option key={b} value={b}>Bloc {b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 ml-1">
                    N° App. <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text" required placeholder="Ex: 12"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium"
                    value={formData.apartmentNumber}
                    onChange={e => setFormData({...formData, apartmentNumber: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 ml-1">
                  Téléphone <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel" required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium"
                  placeholder="+216 -- --- ---"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </>
          )}

          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5 ml-1">
              Mot de passe <span className="text-rose-500">*</span>
            </label>
            <input
              type="password" required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-500/20 outline-none text-sm font-medium"
              placeholder="••••••••"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <div className="text-[9px] font-bold text-rose-400 uppercase tracking-widest text-right">
            * Tous les champs sont obligatoires
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all transform active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              mode === 'LOGIN' ? 'Se connecter' : "Envoyer la demande d'inscription"
            )}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-slate-50 pt-6">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] leading-relaxed">
            {mode === 'LOGIN' 
              ? "Accès sécurisé copropriétaires" 
              : "Validation administrative sous 24h"}
          </p>
        </div>
      </div>

      {onSwitchToAdmin && (
        <button 
          onClick={onSwitchToAdmin}
          className="mt-8 text-slate-400 hover:text-blue-600 text-[10px] font-black uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          {ICONS.Legal} Accès Administration Syndic
        </button>
      )}
    </div>
  );
};

export default ResidentLogin;
