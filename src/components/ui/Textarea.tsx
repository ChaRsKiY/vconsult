import React from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, id, className = "", ...props }, ref) => {
        return (
            <div className="flex flex-col gap-2">
                <label htmlFor={id} className="text-sm font-bold text-slate-900">
                    {label}
                </label>
                <textarea
                    id={id}
                    ref={ref}
                    className={`w-full min-h-[150px] resize-y rounded-xl border border-border-light bg-neutral-soft px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${className}`}
                    {...props}
                />
            </div>
        );
    }
);

Textarea.displayName = "Textarea";
