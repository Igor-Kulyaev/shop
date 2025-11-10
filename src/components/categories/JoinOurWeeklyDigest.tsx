"use client";

import Image from "next/image";
import astronaut from "@/assets/collection/astronaut.png";
import { InputWithButton } from "@/components/ui/InputWithButton";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import Envelope from "@/assets/icons/EnvelopeSimple.svg";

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

const subscribeEmail = async (data: FormData) => {
  const res = await fetch("http://localhost:3100/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Server error");
  return res.json();
};

export const JoinOurWeeklyDigest = () => {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  // Use React Query mutation instead of manual fetch
  const { mutate, isPending } = useMutation({
    mutationFn: subscribeEmail,
    onSuccess: () => {
      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 3000);
    },
    onError: (error) => {
      console.error("Subscription failed:", error);
    },
  });

  const onSubmit = (data: FormData) => mutate(data);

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

        {/* Desktop version */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="hidden lg:block max-w-md"
        >
          <InputWithButton
            type="email"
            placeholder="Enter your email here"
            className={`max-w-md ${errors.email ? "border border-red-500" : ""}`}
            {...register("email")}
            onButtonClick={handleSubmit(onSubmit)}
            disabled={isPending}
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-2">
              {errors.email.message}
            </p>
          )}
          {submitted && (
            <p className="text-green-400 text-sm mt-2">
              ✅ Thanks! You’re subscribed.
            </p>
          )}
        </form>

        {/* Mobile version */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-3 w-full lg:hidden"
        >
          <Input
            type="email"
            placeholder="Enter your email here"
            variant="light"
            className={`w-full ${errors.email ? "border border-red-500" : ""}`}
            {...register("email")}
            disabled={isPending}
          />
          {errors.email && (
            <p className="text-red-400 text-sm text-left">
              {errors.email.message}
            </p>
          )}
          {submitted && (
            <p className="text-green-400 text-sm text-left">
              ✅ Thanks! You’re subscribed.
            </p>
          )}
          <Button
            type="submit"
            disabled={isPending}
            className="
              w-full
              bg-[#A259FF]
              hover:bg-[#8B3DFF]
              text-white font-semibold rounded-full py-3
              transition
            "
            text={isPending ? "Sending..." : "Subscribe"}
            variant="tertiary"
            filled
            icon={<Envelope />}
          >
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};