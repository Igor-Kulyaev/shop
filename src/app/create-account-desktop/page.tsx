"use client";

import Image from "next/image";
import Link from "next/link";
import heroImg from "@/assets/hero/hero.png";
import {Input} from "@/components/ui/Input";
import {Button} from "@/components/ui/Button";

export default function CreateAccountDesktop() {
  return (
    <div className="flex flex-col md:flex-row h-screen text-white bg-[#2B2B2B]">
      {/* Left (Image Section) */}
      <div className="md:w-1/2 w-full h-[300px] md:h-full relative">
        <Image
          src={heroImg}
          alt="NFT hero"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Right (Form Section) */}
      <div className="md:w-1/2 w-full flex items-center justify-center md:px-10 py-12">
        <div className="w-full">
          <h1 className="text-h4 md:text-h3 lg:text-h2 font-bold mb-4">Create Account</h1>
          <p className="text-[#CCC] mb-8">
            Welcome! Enter your details and start creating, collecting and selling NFTs.
          </p>

          <form className="flex flex-col gap-5">
            <Input placeholder="Username" type="text" variant="light" />
            <Input placeholder="Email Address" type="email" variant="light" />
            <Input placeholder="Password" type="password" variant="light" />
            <Input placeholder="Confirm Password" type="password" variant="light" />
            <Button className="bg-[#A259FF] hover:bg-[#8b3dff] text-white w-full py-3 rounded-xl font-semibold" text="Create account"/>
          </form>

          <p className="text-center text-sm text-[#CCC] mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-[#A259FF] hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}