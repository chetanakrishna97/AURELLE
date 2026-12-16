import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Info } from 'lucide-react';

interface ToastOptions {
  message: string;
  type?: 'success' | 'info' | 'error';
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface Toast extends ToastOptions {
  id: string;
}

interface ToastContextType {
  showToast: (options: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(({ message, type = 'info', duration = 4000, action }: ToastOptions) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type, duration, action }]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center p-4 sm:p-6 gap-2 pointer-events-none w-full max-w-sm">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              className="pointer-events-auto flex items-center justify-between w-full bg-ink-black text-ivory rounded-xl shadow-2xl overflow-hidden py-3 px-4 border border-champagne/10 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                {toast.type === 'success' && <CheckCircle2 size={18} className="text-green-400 shrink-0" />}
                {toast.type === 'info' && <Info size={18} className="text-champagne shrink-0" />}
                <span className="text-xs sm:text-sm font-medium leading-snug">{toast.message}</span>
              </div>

              <div className="flex items-center gap-3 shrink-0 ml-4">
                {toast.action && (
                  <button
                    onClick={() => {
                      toast.action!.onClick();
                      removeToast(toast.id);
                    }}
                    className="text-[10px] sm:text-xs font-bold tracking-wider uppercase text-dusty-rose hover:text-white transition-colors"
                  >
                    {toast.action.label}
                  </button>
                )}
                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-ivory/50 hover:text-ivory transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
