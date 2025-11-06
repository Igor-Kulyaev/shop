import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import React from "react";

interface InputWithButtonProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  buttonText?: string;
  onButtonClick?: () => void;
  layout?: "horizontal" | "vertical";
}

export const InputWithButton = ({
                                  className,
                                  buttonText = "Subscribe",
                                  layout = "horizontal",
                                  onButtonClick,
                                  ...props
                                }: InputWithButtonProps) => {
  const vertical = layout === "vertical";
  return (
    <div
      className={`flex ${
        vertical ? "flex-col space-y-3" : "flex-row"
      } items-stretch w-full`}
    >
      <input
        {...props}
        className={`flex-1 bg-white text-black placeholder:text-[#666] rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A259FF] ${
          vertical ? "w-full" : "rounded-r-none"
        }`}
      />
      <button
        onClick={onButtonClick}
        className={`bg-[#A259FF] text-white font-semibold rounded-full flex items-center justify-center gap-2 px-5 py-3 transition hover:bg-[#8a3ffb] ${
          vertical ? "w-full" : "rounded-l-none"
        }`}
      >
        ✉ Subscribe
      </button>
    </div>
  );
};