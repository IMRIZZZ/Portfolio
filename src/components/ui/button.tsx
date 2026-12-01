"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "accent";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      children,
      ...props
    },
    ref
  ) {
    const buttonClasses = cn(
      "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
      {
        default: "bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100",
        outline: "border border-white/20 text-white hover:bg-white/10 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800/50",
        ghost: "text-slate-500 hover:text-white hover:bg-white/5 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800",
        accent: "bg-accent-500 text-white hover:bg-accent-600 shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]",
      }[variant],
      {
        default: "px-4 py-2.5 text-sm",
        sm: "px-3 py-1.5 text-xs",
        lg: "px-6 py-3 text-base",
        icon: "px-2 h-10 w-10",
      }[size],
      className
    );

    if (asChild) {
      const child = React.Children.only(children) as React.ReactElement<any>;
      return React.cloneElement(child, {
        className: cn(buttonClasses, child.props.className as string | undefined),
        ...props,
      });
    }

    return (
      <button ref={ref} className={buttonClasses} type="button" {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
