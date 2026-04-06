import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, X, AlertCircle, Lock } from 'lucide-react';
import { useRole } from '../../context/RoleContext';

const AdminVerifyModal = ({ isOpen, onClose }) => {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const { verifyAdmin } = useRole();

  useEffect(() => {
    if (!isOpen) {
      setPasscode('');
      setError(false);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (verifyAdmin(passcode)) {
      onClose();
    } else {
      setError(true);
      setPasscode('');
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleCharClick = (char) => {
    if (passcode.length < 4) {
      setPasscode(prev => prev + char);
      setError(false);
    }
  };

  const handleDelete = () => {
    setPasscode(prev => prev.slice(0, -1));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-sm glass bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
        >
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-8 h-8 text-primary" />
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Admin Verification</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
              Please enter the security passcode to access administrative features.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex justify-center gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <div 
                    key={i}
                    className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all duration-200 ${
                      error 
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/20' 
                        : passcode.length > i 
                          ? 'border-primary bg-primary/5' 
                          : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    {passcode.length > i && (
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-800 dark:bg-white animate-in zoom-in duration-200" />
                    )}
                  </div>
                ))}
              </div>

              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-rose-500 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  Incorrect passcode. Try again.
                </motion.p>
              )}

              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleCharClick(num.toString())}
                    className="h-14 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-lg transition-colors border border-slate-200 dark:border-slate-800 shadow-sm"
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleDelete}
                  className="h-14 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 font-bold transition-colors border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCharClick('0')}
                  className="h-14 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-lg transition-colors border border-slate-200 dark:border-slate-800 shadow-sm"
                >
                  0
                </button>
                <button
                  type="submit"
                  disabled={passcode.length < 4}
                  className={`h-14 rounded-2xl font-bold transition-all flex items-center justify-center shadow-lg ${
                    passcode.length === 4 
                      ? 'bg-primary text-white shadow-primary/20 hover:bg-primary-dark' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600 cursor-not-allowed'
                  }`}
                >
                  <Lock className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AdminVerifyModal;
