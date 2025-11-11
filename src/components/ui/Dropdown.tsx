"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import User from "@/assets/icons/User.svg";

interface DropdownProps {
  open: boolean;
  onClose: () => void;
  user?: any;
  onLogin?: () => void;
  onSignUp?: () => void;
  onLogout?: () => void;
}

export const Dropdown = ({
                           open,
                           onClose,
                           user,
                           onLogin,
                           onSignUp,
                           onLogout,
                         }: DropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const button = document.querySelector('[aria-label="Toggle menu"]');
      if (button && button.contains(event.target as Node)) return;
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute right-4 mt-50 w-56 bg-[#3B3B3B] rounded-lg shadow-lg border border-[#555] z-50"
    >
      <ul className="flex flex-col p-2 space-y-2">
        <li><Link href="/marketplace-desktop" onClick={onClose}>Marketplace</Link></li>
        <li><Link href="/rankings-desktop" onClick={onClose}>Rankings</Link></li>
        <li><Link href="/connect-wallet-desktop" onClick={onClose}>Connect a wallet</Link></li>

        {user ? (
          <>
            <li className="text-center text-[#CCC] font-semibold py-1">
              {user.username}
            </li>
            <li>
              <Button
                variant="secondary"
                filled
                text="Logout"
                className="w-full"
                onClick={() => {
                  onLogout?.();
                  onClose();
                }}
              />
            </li>
          </>
        ) : (
          <li>
            <Button
              variant="secondary"
              filled
              text="Sign Up"
              icon={<User />}
              className="w-full"
              onClick={() => {
                onSignUp?.();
                onClose();
              }}
            />
          </li>
        )}
      </ul>
    </div>
  );
};