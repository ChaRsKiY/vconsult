import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, id, className = "", ...props }, ref) => {
        return (
            <div className="flex flex-col gap-2">
                <label htmlFor={id} className="text-sm font-bold text-slate-900">
                    {label}
                </label>
                <input
                    id={id}
                    ref={ref}
                    className={`w-full rounded-xl border border-border-light bg-neutral-soft px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${className}`}
                    {...props}
                />
            </div>
        );
    }
);

Input.displayName = "Input";
