import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, X, Download, FileArchive, CheckCircle2 } from 'lucide-react';

const TaxDocumentModal = ({ isOpen, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [year, setYear] = useState('2023');

  useEffect(() => {
    if (!isOpen) {
      setIsSubmitting(false);
      setIsSuccess(false);
      setYear('2023');
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Simulate file download trigger
      const link = document.createElement('a');
      const blob = new Blob(['Mock Tax Document Content'], { type: 'text/plain' });
      link.href = URL.createObjectURL(blob);
      link.download = `NovaLedger_Tax_Report_${year}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => onClose(), 2500);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={!isSubmitting ? onClose : undefined}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-sm glass bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-white/20 overflow-hidden z-10 block"
        >
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 text-center"
            >
              <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Generation Complete</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Your tax document for {year} has been downloaded securely.
              </p>
            </motion.div>
          ) : (
            <div className="p-8">
              <div className="flex flex-col items-center text-center gap-4 mb-8">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center overflow-hidden shrink-0">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800 dark:text-white">Tax Documents</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Compile comprehensive financial records for your tax filing.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300">
                    Select Fiscal Year
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['2021', '2022', '2023', '2024'].map(y => (
                      <button
                        key={y}
                        type="button"
                        onClick={() => setYear(y)}
                        className={`py-3 px-4 rounded-xl border text-sm font-bold transition-all ${
                          year === y 
                          ? 'border-primary bg-primary/10 text-primary dark:border-primary/50 dark:text-primary-light' 
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-4 py-3.5 text-white bg-primary hover:bg-primary-dark rounded-xl font-bold transition-colors shadow-lg shadow-primary/20 sm:text-sm disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Generating PDF...
                      </>
                    ) : (
                      <>
                        <Download className="w-5 h-5" />
                        Download Bundle
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
          
          {!isSubmitting && !isSuccess && (
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TaxDocumentModal;
