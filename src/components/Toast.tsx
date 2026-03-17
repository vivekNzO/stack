"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ToastMessage = { id: number; text: string; type?: "success" | "error" };

type ToastContextValue = {
  toast: (text: string, type?: "success" | "error") => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ToastMessage[]>([]);
  const idRef = useRef(0);
  const timeoutRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  const toast = useCallback((text: string, type: "success" | "error" = "success") => {
    const id = ++idRef.current;
    setMessages((prev) => [...prev, { id, text, type }]);
    const t = setTimeout(() => {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      timeoutRef.current.delete(id);
    }, 3000);
    timeoutRef.current.set(id, t);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        className="fixed bottom-6 left-4 right-4 z-[100] flex flex-col gap-2 sm:left-1/2 sm:right-auto sm:w-full sm:max-w-sm sm:-translate-x-1/2"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0)" }}
        aria-live="polite"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`min-w-0 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg sm:px-5 ${
              m.type === "error"
                ? "border-red-200 bg-red-50 text-red-800"
                : "border-green-200 bg-white text-gray-800 shadow-green-200/20"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
