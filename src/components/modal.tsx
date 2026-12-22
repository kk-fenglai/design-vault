"use client";

import { useEffect, useRef } from "react";

/** 基于原生 <dialog> 的模态框;点遮罩或按 Esc 关闭 */
export function Modal({
  open,
  onClose,
  className = "",
  labelledBy,
  describedBy,
  children,
}: {
  open: boolean;
  onClose: () => void;
  className?: string;
  labelledBy?: string;
  describedBy?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={`m-auto max-h-none max-w-none bg-transparent p-0 text-foreground ${className}`}
    >
      {open && children}
    </dialog>
  );
}
