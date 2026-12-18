import { useSyncExternalStore } from "react";

export type Toast = { id: number; kind: "success" | "error" | "info"; message: string };

let toasts: Toast[] = [];
let counter = 0;
const listeners = new Set<() => void>();
const EMPTY: Toast[] = [];

function emit() {
  listeners.forEach((l) => l());
}
function push(kind: Toast["kind"], message: string) {
  counter += 1;
  const id = counter;
  toasts = [...toasts, { id, kind, message }];
  emit();
  window.setTimeout(() => dismissToast(id), 4200);
}
export function dismissToast(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}
export const toast = {
  success: (m: string) => push("success", m),
  error: (m: string) => push("error", m),
  info: (m: string) => push("info", m),
};
export function useToasts(): Toast[] {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => toasts,
    () => EMPTY,
  );
}
