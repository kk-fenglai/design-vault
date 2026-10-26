"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useT } from "./locale";

/** 密码输入框,右侧眼睛按钮切换显示/隐藏;className 给外层(间距、宽度),inputClassName 给输入框 */
export function PasswordInput({
  className = "",
  inputClassName = "",
  ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "className"> & { className?: string; inputClassName?: string }) {
  const { t } = useT();
  const [visible, setVisible] = useState(false);
  const label = visible ? t.login.hidePassword : t.login.showPassword;
  return (
    <div className={`relative ${className}`}>
      <input {...props} type={visible ? "text" : "password"} className={`${inputClassName} pr-11`} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={label}
        aria-pressed={visible}
        title={label}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-white/50 transition-colors hover:text-white"
      >
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}
