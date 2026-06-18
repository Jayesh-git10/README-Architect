import * as React from "react";
import { X, CheckCircle2, AlertCircle, Info } from "lucide-react";

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: ToastType;
}

interface ToastContextProps {
  toast: (title: string, description?: string, type?: ToastType) => void;
}

const ToastContext = React.createContext<ToastContextProps | undefined>(undefined);

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = React.useState<ToastMessage[]>([]);

  const toast = React.useCallback((title: string, description?: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, type }]);

    // Auto remove after 3 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast viewport */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-full max-w-[360px] pointer-events-none">
        {toasts.map((t) => {
          let Icon = Info;
          let colorClass = "bg-white border-zinc-200 text-zinc-950 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-50";
          let iconClass = "text-zinc-500";

          if (t.type === "success") {
            Icon = CheckCircle2;
            colorClass = "bg-zinc-950 border-zinc-800 text-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-50 shadow-emerald-500/10";
            iconClass = "text-emerald-500";
          } else if (t.type === "error") {
            Icon = AlertCircle;
            colorClass = "bg-red-50 border-red-200 text-red-950 dark:bg-red-950 dark:border-red-900 dark:text-red-50";
            iconClass = "text-red-500";
          }

          return (
            <div
              key={t.id}
              className={`flex w-full items-start gap-3 rounded-lg border p-4 shadow-lg pointer-events-auto transition-all animate-in slide-in-from-bottom-5 duration-300 ${colorClass}`}
            >
              <Icon className={`h-5 w-5 mt-0.5 flex-shrink-0 ${iconClass}`} />
              <div className="flex-1 flex flex-col gap-1">
                <p className="text-sm font-semibold leading-none">{t.title}</p>
                {t.description && (
                  <p className="text-xs leading-normal opacity-80">{t.description}</p>
                )}
              </div>
              <button
                onClick={() => removeToast(t.id)}
                className="opacity-70 hover:opacity-100 transition-opacity select-none cursor-pointer flex-shrink-0"
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
