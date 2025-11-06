"use client";

import Image, { StaticImageData } from "next/image";

// Import your images (replace these paths with actual ones)
import wallet from "@/assets/collection/wallet.png";

interface Step {
  image: StaticImageData;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    image: wallet,
    title: "Setup Your Wallet",
    description:
      "Set up your wallet of choice. Connect it to the NFT marketplace by clicking the wallet icon.",
  },
  {
    image: wallet,
    title: "Create Collection",
    description:
      "Upload your work and set up your collection. Add a description, social links, and floor price.",
  },
  {
    image: wallet,
    title: "Start Earning",
    description:
      "Choose between auctions and fixed-price listings. Start earning by selling your NFTs or trading others.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-[115px] max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="text-left mb-12">
        <h2 className="text-h4 md:text-h3 lg:text-h2 font-bold">How It Works</h2>
        <p className="text-body mt-2">Find out how to get started</p>
      </div>

      {/* Cards */}
      <div className="flex flex-col md:grid md:grid-cols-3 md:gap-6 gap-6">
        {steps.map((step, i) => (
          <div
            key={i}
            className={`
              bg-[#3B3B3B] rounded-2xl shadow-md overflow-hidden 
              flex md:flex-col items-center md:items-start w-full
            `}
            style={{
              height: "auto",
            }}
          >
            {/* Image */}
            <div
              className={`
                relative flex-shrink-0 
                w-[80px] h-[80px] md:w-full md:h-[210px] lg:h-[330px]
                flex justify-center items-center
              `}
            >
              <Image
                src={step.image}
                alt={step.title}
                fill={false}
                width={210}
                height={210}
                className={`
                  object-contain md:object-cover 
                  md:rounded-t-2xl rounded-2xl
                `}
              />
            </div>

            {/* Text */}
            <div
              className={`
                p-4 md:p-6 flex flex-col justify-center 
                md:justify-start text-center md:text-left
              `}
            >
              <h3 className="text-lg font-semibold text-white mb-2 text-center">
                {step.title}
              </h3>
              <p className="text-sm text-[#CCC] leading-relaxed text-center">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};