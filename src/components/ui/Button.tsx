import Image from "next/image";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "tertiary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  filled?: boolean;
  icon?: React.ReactNode; // ✅ FIX: ReactNode (accepts <User />)
  text?: string;
}

export const Button = ({
                         variant = "primary",
                         filled = true,
                         icon,
                         text,
                         className,
                         ...props
                       }: ButtonProps) => {
  const baseStyles =
    "flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200";

  const variantStyles = {
    primary: filled
      ? "bg-[#A259FF] text-white hover:bg-[#8b3fff]"
      : "border border-[#A259FF] text-white hover:bg-[#A259FF]/10",
    secondary: filled
      ? "bg-[#A259FF] text-white hover:bg-[#8b3fff]"
      : "border border-[#A259FF]/60 text-white hover:bg-[#A259FF]/10",
    tertiary: filled
      ? "bg-[#A259FF] text-white hover:bg-[#8b3fff]"
      : "border border-[#A259FF]/40 text-white hover:bg-[#A259FF]/10",
  };

  const sizeStyles = {
    primary: "h-[72px] px-6 text-lg",
    secondary: "h-[60px] px-6 text-base",
    tertiary: "h-[40px] px-6 text-sm",
  };

  return (
    <button
      className={cn(
        "cursor-pointer",
        baseStyles,
        variantStyles[variant],
        sizeStyles[variant],
        className
      )}
      {...props}
    >
      {icon && icon}
      {text && <span>{text}</span>}
    </button>
  );
};