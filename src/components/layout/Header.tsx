"use client";

import { useState } from "react";
import Storefront from "@/assets/icons/Storefront.svg";
import User from "@/assets/icons/User.svg";
import Link from "next/link";
import {Button} from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import {useRouter} from "next/navigation";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const toggleMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // ⬅️ Prevent outside click handler from running
    setMenuOpen((prev) => !prev);
  }

  const handleSignUp = () => {
    router.push("/create-account-desktop");
  };

  return (
    <header className="bg-[#2B2B2B] text-white py-4 text-body">
      <div className="container flex items-center justify-between mx-auto w-full max-w-[375px] md:max-w-[834px] lg:max-w-[1280px]">
        <Link href="/" className="font-bold lg:w-[250px] flex items-center gap-2">
          <Storefront className="w-8 h-8"/>
          <span className="text-body lg:text-h5">NFT Marketplace</span>
        </Link>

        <div className="ml-auto flex items-center gap-4">
          <nav className="hidden lg:flex">
            <ul className="flex list-none p-0 m-0 items-center space-x-6">
              <li>
                <Link href="/marketplace-desktop" className="font-bold">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/rankings-desktop" className="font-bold">
                  Rankings
                </Link>
              </li>
              <li>
                <Link href="/connect-wallet-desktop" className="font-bold">
                  Connect a wallet
                </Link>
              </li>
              <li>
                <Button variant="secondary" filled text="Sign Up" icon={<User/>} onClick={handleSignUp} />
              </li>
            </ul>
          </nav>
          <button
            className="lg:hidden text-xl cursor-pointer"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >☰
          </button>
          <Dropdown open={menuOpen} onClose={() => setMenuOpen(false)} />
        </div>
      </div>
    </header>
  );
};