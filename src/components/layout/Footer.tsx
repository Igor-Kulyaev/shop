"use client";

import { InputWithButton } from "@/components/ui/InputWithButton";
import YoutubeIcon from "@/assets/icons/YoutubeLogo.svg";
import TwitterIcon from "@/assets/icons/TwitterLogo.svg";
import FacebookIcon from "@/assets/icons/TwitterLogo.svg";
import InstagramIcon from "@/assets/icons/InstagramLogo.svg";
import Storefront from "@/assets/icons/Storefront.svg";
import Link from "next/link";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

const schema = z.object({
    email: z
      .string()
      .min(1, "Email is required")
      .email("Enter a valid email address"),
});

type FormData = z.infer<typeof schema>;

// Mutation to backend
const subscribeEmail = async (data: FormData) => {
    const res = await fetch("http://localhost:3100/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Server error");
    return res.json();
};

export const Footer = () => {
    const [submitted, setSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>({ resolver: zodResolver(schema) });

    const { mutate, isPending } = useMutation({
        mutationFn: subscribeEmail,
        onSuccess: () => {
            setSubmitted(true);
            reset();
            setTimeout(() => setSubmitted(false), 3000);
        },
        onError: (err) => {
            console.error("❌ Subscription failed:", err);
        },
    });

    const onSubmit = (data: FormData) => mutate(data);

    return (
      <footer className="bg-[#3B3B3B] text-white px-6 md:px-12 lg:px-24 py-10 md:py-14 w-full">
          <div
            className="
          flex flex-col lg:flex-row justify-between gap-10
          w-full mx-auto max-w-[375px] md:max-w-[834px] lg:max-w-[1280px]
        "
          >
              {/* NFT Marketplace Section */}
              <div className="flex-1">
                  <div className="flex items-center gap-2 mb-4">
                      <Storefront className="w-8 h-8" />
                      <h4 className="font-bold text-lg">NFT Marketplace</h4>
                  </div>

                  <p className="text-sm text-[#CCC] mb-4">
                      NFT marketplace UI created with Anima for Figma.
                  </p>
                  <p className="text-sm text-[#CCC] mb-4">Join our community</p>

                  <div className="flex space-x-4">
                      <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">
                          <YoutubeIcon className="w-8 h-8 cursor-pointer hover:opacity-80 transition" />
                      </a>
                      <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer">
                          <TwitterIcon className="w-8 h-8 cursor-pointer hover:opacity-80 transition" />
                      </a>
                      <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer">
                          <FacebookIcon className="w-8 h-8 cursor-pointer hover:opacity-80 transition" />
                      </a>
                      <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer">
                          <InstagramIcon className="w-8 h-8 cursor-pointer hover:opacity-80 transition" />
                      </a>
                  </div>
              </div>

              {/* Explore Section */}
              <div className="flex-1">
                  <h4 className="font-bold text-lg mb-4">Explore</h4>
                  <ul className="space-y-3 text-sm text-[#CCC]">
                      <li>
                          <Link
                            href="/marketplace-desktop"
                            className="hover:text-white transition cursor-pointer"
                          >
                              Marketplace
                          </Link>
                      </li>
                      <li>
                          <Link
                            href="/rankings-desktop"
                            className="hover:text-white transition cursor-pointer"
                          >
                              Rankings
                          </Link>
                      </li>
                      <li>
                          <Link
                            href="/connect-wallet-desktop"
                            className="hover:text-white transition cursor-pointer"
                          >
                              Connect a wallet
                          </Link>
                      </li>
                  </ul>
              </div>

              {/* Weekly Digest */}
              <div className="flex-1">
                  <h4 className="font-bold text-lg mb-4">Join Our Weekly Digest</h4>
                  <p className="text-sm text-[#CCC] mb-4">
                      Get exclusive promotions & updates straight to your inbox.
                  </p>

                  {/* Large screen input */}
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="hidden lg:block max-w-sm"
                  >
                      <InputWithButton
                        type="email"
                        placeholder="Enter your email here"
                        {...register("email")}
                        className={`${errors.email ? "border border-red-500" : ""}`}
                        onButtonClick={handleSubmit(onSubmit)}
                        disabled={isPending}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-sm mt-2">{errors.email.message}</p>
                      )}
                      {submitted && (
                        <p className="text-green-400 text-sm mt-2">
                            ✅ Thanks! You’re subscribed.
                        </p>
                      )}
                  </form>

                  {/* Medium and small screens — stacked */}
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="block lg:hidden space-y-3"
                  >
                      <InputWithButton
                        type="email"
                        placeholder="Enter Your Email Address"
                        layout="vertical"
                        {...register("email")}
                        className={`${errors.email ? "border border-red-500" : ""}`}
                        onButtonClick={handleSubmit(onSubmit)}
                        disabled={isPending}
                      />
                      {errors.email && (
                        <p className="text-red-400 text-sm">{errors.email.message}</p>
                      )}
                      {submitted && (
                        <p className="text-green-400 text-sm">
                            ✅ Thanks! You’re subscribed.
                        </p>
                      )}
                  </form>
              </div>
          </div>

          <div className="border-t border-[#555] mt-10 pt-4 text-xs text-[#AAA] text-center lg:text-left">
              © NFT Market. Use this template freely.
          </div>
      </footer>
    );
};