"use client";

import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "accent";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
  magnetic?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      magnetic = false,
      children,
      ...props
    },
    ref
  ) {
    const [x, setX] = useState(0);
    const [y, setY] = useState(0);
    const btnRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
      const el = btnRef.current;
      if (!el || !magnetic) return;

      const handleMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const moveX = ((e.clientX - centerX) / rect.width) * 40;
        const moveY = ((e.clientY - centerY) / rect.height) * 40;
        setX(moveX);
        setY(moveY);
      };

      const handleLeave = () => {
        setX(0);
        setY(0);
      };

      el.addEventListener("mousemove", handleMove);
      el.addEventListener("mouseleave", handleLeave);
      return () => {
        el.removeEventListener("mousemove", handleMove);
        el.removeEventListener("mouseleave", handleLeave);
      };
    }, [magnetic]);

    const Comp = asChild ? React.Fragment : "button";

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

    const style = magnetic
      ? { transform: `translate(${x}px, ${y}px)` }
      : undefined;

    if (asChild) {
      const child = React.Children.only(children) as React.ReactElement<any>;
      return React.cloneElement(child, {
        className: cn(buttonClasses, child.props.className as string | undefined),
        style: magnetic ? { ...child.props.style, ...style } : child.props.style,
        ...props,
      });
    }

    return (
      <button
        ref={magnetic ? btnRef : ref}
        className={buttonClasses}
        style={style}
        type="button"
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
