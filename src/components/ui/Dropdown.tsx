"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import User from "@/assets/icons/User.svg";

interface DropdownProps {
  open: boolean;
  onClose: () => void;
}

export const Dropdown = ({ open, onClose }: DropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Ignore clicks on the toggle button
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
      className="absolute right-0 mt-60 mr-15 w-56 bg-[#3B3B3B] rounded-lg shadow-lg border border-[#555] z-50"
    >
      <ul className="flex flex-col p-2 space-y-2">
        <li>
          <Link
            href="/marketplace-desktop"
            onClick={onClose}
            className="block px-4 py-2 rounded hover:bg-[#4A4A4A] font-semibold"
          >
            Marketplace
          </Link>
        </li>
        <li>
          <Link
            href="/rankings-desktop"
            onClick={onClose}
            className="block px-4 py-2 rounded hover:bg-[#4A4A4A] font-semibold"
          >
            Rankings
          </Link>
        </li>
        <li>
          <Link
            href="/connect-wallet-desktop"
            onClick={onClose}
            className="block px-4 py-2 rounded hover:bg-[#4A4A4A] font-semibold"
          >
            Connect a wallet
          </Link>
        </li>
        <li>
          <div className="px-2">
            <Button
              variant="secondary"
              filled
              text="Sign Up"
              icon={<User />}
              className="w-full"
              onClick={onClose}
            />
          </div>
        </li>
      </ul>
    </div>
  );
};