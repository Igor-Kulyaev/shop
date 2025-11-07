import { cn } from "@/lib/utils";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  variant?: "dark" | "light"; // new prop
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, variant = "dark", ...props }, ref) => {
    const variantStyles =
      variant === "dark"
        ? `
            bg-[#2B2B2B]
            text-white
            placeholder-[#888]
            border
            border-[#3B3B3B]
            focus:border-[#A259FF]
            focus:ring-[#A259FF]
          `
        : `
            bg-white
            text-black
            placeholder-[#6B6B6B]
            border
            border-[#E0E0E0]
            focus:border-[#A259FF]
            focus:ring-[#A259FF]
          `;

    return (
      <div className="relative w-full">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#888]">
            {icon}
          </span>
        )}

        <input
          ref={ref}
          className={cn(
            `
            w-full
            rounded-full
            px-4 py-3 md:px-5 md:py-4
            focus:outline-none
            focus:ring-2
            transition
            ${icon ? "pl-10" : ""}
            ${variantStyles}
          `,
            className
          )}
          {...props}
        />
      </div>
    );
  }
);