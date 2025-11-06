"use client";

import Image from "next/image";
import astronaut from "@/assets/collection/astronaut.png";
import {InputWithButton} from "@/components/ui/InputWithButton";
import {Input} from "@/components/ui/Input";
import {Button} from "@/components/ui/Button";
import Envelope from "@/assets/icons/EnvelopeSimple.svg";

export const JoinOurWeeklyDigest = () => {
  return (
    <section
      className="
        bg-[#3B3B3B]
        rounded-2xl shadow-md overflow-hidden mx-auto mt-16
        flex flex-col md:flex-row items-center justify-between
        px-6 md:px-10 lg:px-16 py-8 md:py-12
        w-[90%] max-w-[1050px] mb-10
      "
    >
      {/* Astronaut image */}
      <div className="relative w-[160px] h-[160px] md:w-[220px] md:h-[220px] lg:w-[300px] lg:h-[300px] flex-shrink-0">
        <Image
          src={astronaut}
          alt="Astronaut reading"
          fill
          className="object-cover rounded-xl"
        />
      </div>

      {/* Text + Input */}
      <div className="flex flex-col justify-center text-center md:text-left mt-6 md:mt-0 md:ml-10 flex-grow w-full">
        <h3 className="text-h5 md:text-h4 lg:text-h3 font-bold text-white">
          Join Our Weekly Digest
        </h3>
        <p className="text-sm md:text-base mt-3 mb-6 text-[#ccc]">
          Get exclusive promotions & updates straight to your inbox.
        </p>

        <div className="hidden lg:block">
          <InputWithButton
            type="email"
            placeholder="Enter your email here"
            onButtonClick={() => console.log("Subscribed!")}
            className="max-w-md"
          />
        </div>

        <div className="flex flex-col gap-3 w-full lg:hidden">
          <Input
            type="email"
            placeholder="Enter your email here"
            variant="light"
            className="w-full"
          />
          <Button
            className="
              w-full
              bg-[#A259FF]
              hover:bg-[#8B3DFF]
              text-white font-semibold rounded-full py-3
              transition
            "
            text="Subscribe"
            variant="tertiary"
            filled
            icon={<Envelope />}
            onClick={() => console.log("Subscribed!")}
          >
            Subscribe
          </Button>
        </div>
      </div>
    </section>
  );
};