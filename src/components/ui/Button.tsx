import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "outline" | "solid" | "gradient" | "dark";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
};

export const Button: React.FC<ButtonProps> = ({
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...props
}) => {
    const baseStyles = "rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-primary text-white shadow-primary/20 hover:bg-primary/90 hover:scale-[1.02]",
        outline: "border border-border-light bg-white text-slate-900 shadow-none hover:bg-neutral-soft",
        solid: "bg-slate-900 border border-border-light text-white shadow-none hover:bg-slate-800 hover:text-white",
        gradient: "bridge-gradient text-white shadow-primary/20 shadow-lg",
        dark: "bg-slate-900 text-white shadow-none hover:bg-slate-800",
    };

    const sizes = {
        sm: "px-5 py-2.5 text-sm",
        md: "px-8 py-3 text-sm",
        lg: "px-8 py-4 text-base",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
};
