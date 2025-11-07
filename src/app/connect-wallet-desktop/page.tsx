"use client";

import Image from "next/image";
import Link from "next/link";
import heroImg from "@/assets/hero/hero.png";

import MetamaskIcon from "@/assets/icons/Metamask.svg";
import WalletConnectIcon from "@/assets/icons/WalletConnect.svg";
import CoinbaseIcon from "@/assets/icons/Coinbase.svg";

export default function ConnectWalletDesktop() {
  const wallets = [
    {
      name: "Metamask",
      icon: <MetamaskIcon className="w-10 h-10" />,
      bg: "bg-transparent",
      border: "border-[#F6851B]",
      href: "https://metamask.io/",
    },
    {
      name: "Wallet Connect",
      icon: <WalletConnectIcon className="w-10 h-10" />,
      bg: "bg-transparent",
      border: "border-[#377DF7]",
      href: "https://walletconnect.com/",
    },
    {
      name: "Coinbase",
      icon: <CoinbaseIcon className="w-10 h-10" />,
      bg: "bg-transparent",
      border: "border-[#0052FF]",
      href: "https://www.coinbase.com/wallet",
    },
  ];

  return (
    <div className="flex flex-col md:flex-row h-screen text-white bg-[#2B2B2B]">
      {/* Left (Hero Image Section) */}
      <div className="md:w-1/2 w-full h-[300px] md:h-full relative">
        <Image
          src={heroImg}
          alt="NFT hero"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Right (Wallet Connect Section) */}
      <div className="md:w-1/2 w-full flex items-center justify-center px-6 md:px-10 py-12">
        <div className="w-full max-w-md">
          <h1 className="text-h4 md:text-h3 lg:text-h2 font-bold mb-4">
            Connect Wallet
          </h1>
          <p className="text-[#CCC] mb-8">
            Choose a wallet you want to connect. There are several wallet providers.
          </p>

          <div className="flex flex-col gap-5">
            {wallets.map((wallet) => (
              <Link
                key={wallet.name}
                href={wallet.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  flex items-center justify-between w-full px-6 py-4
                  rounded-xl border-2 transition-all duration-300
                  hover:scale-[1.02] hover:shadow-lg hover:bg-[#A259FF]/10
                  ${wallet.border}
                `}
              >
                <div className="flex items-center space-x-3">
                  {wallet.icon}
                  <span className="font-semibold text-base">{wallet.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}