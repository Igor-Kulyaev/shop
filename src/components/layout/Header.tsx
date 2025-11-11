"use client";

import { useState, useEffect } from "react";
import Storefront from "@/assets/icons/Storefront.svg";
import User from "@/assets/icons/User.svg";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Dropdown } from "@/components/ui/Dropdown";
import { useRouter } from "next/navigation";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const loadUser = () => {
      const stored = localStorage.getItem("user");
      setUser(stored ? JSON.parse(stored) : null);
    };

    // initial load
    loadUser();

    // listen for login/logout events
    window.addEventListener("user-changed", loadUser);

    // cleanup
    return () => window.removeEventListener("user-changed", loadUser);
  }, []);

  const toggleMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setMenuOpen((prev) => !prev);
  };

  const handleSignUp = () => router.push("/create-account-desktop");
  const handleLogin = () => router.push("/login");
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.dispatchEvent(new Event("user-changed"));
    router.refresh();
  };

  return (
    <header className="bg-[#2B2B2B] text-white py-4 text-body relative">
      <div className="container flex items-center justify-between mx-auto w-full max-w-[1280px]">
        <Link href="/" className="font-bold flex items-center gap-2">
          <Storefront className="w-8 h-8" />
          <span className="text-body lg:text-h5">NFT Marketplace</span>
        </Link>

        {/* Desktop */}
        <div className="ml-auto flex items-center gap-4">
          <nav className="hidden lg:flex">
            <ul className="flex list-none p-0 m-0 items-center space-x-6">
              <li><Link href="/marketplace-desktop">Marketplace</Link></li>
              <li><Link href="/rankings-desktop">Rankings</Link></li>
              <li><Link href="/connect-wallet-desktop">Connect a wallet</Link></li>

              {!user ? (
                <li>
                  <Button
                    variant="secondary"
                    filled
                    text="Sign Up"
                    icon={<User />}
                    onClick={handleSignUp}
                  />
                </li>
              ) : (
                <li className="flex items-center gap-3">
                  <span className="font-semibold">{user.username}</span>
                  <Button
                    variant="secondary"
                    filled
                    text="Logout"
                    onClick={handleLogout}
                  />
                </li>
              )}
            </ul>
          </nav>

          {/* Mobile */}
          <button
            className="lg:hidden text-xl cursor-pointer"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            ☰
          </button>
          <Dropdown
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            user={user}
            onLogin={handleLogin}
            onSignUp={handleSignUp}
            onLogout={handleLogout}
          />
        </div>
      </div>
    </header>
  );
};