"use client";

import Image from "next/image";
import Link from "next/link";
import heroImg from "@/assets/hero/hero.png";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

// ✅ Validation schema
const schema = z
  .object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type FormData = z.infer<typeof schema>;

// ✅ Mutation (send data to backend)
const createAccount = async (data: FormData) => {
  const res = await fetch("http://localhost:3100/api/accounts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: data.username,
      email: data.email,
      password: data.password,
    }),
  });
  if (!res.ok) throw new Error("Failed to create account");
  return res.json();
};

export default function CreateAccountDesktop() {
  const [successMsg, setSuccessMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: createAccount,
    onSuccess: () => {
      setSuccessMsg("🎉 Account created successfully!");
      reset();
      setTimeout(() => setSuccessMsg(""), 3000);
    },
  });

  const onSubmit = (data: FormData) => mutate(data);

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
          <h1 className="text-h4 md:text-h3 lg:text-h2 font-bold mb-4">
            Create Account
          </h1>
          <p className="text-[#CCC] mb-8">
            Welcome! Enter your details and start creating, collecting and
            selling NFTs.
          </p>

          {/* ✅ Form with validation */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            <div>
              <Input
                placeholder="Username"
                type="text"
                variant="light"
                {...register("username")}
              />
              {errors.username && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div>
              <Input
                placeholder="Email Address"
                type="email"
                variant="light"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <Input
                placeholder="Password"
                type="password"
                variant="light"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <Input
                placeholder="Confirm Password"
                type="password"
                variant="light"
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="bg-[#A259FF] hover:bg-[#8b3dff] text-white w-full py-3 rounded-xl font-semibold"
              text={isPending ? "Creating..." : "Create account"}
              disabled={isPending}
            />
          </form>

          {/* ✅ Feedback messages */}
          {isError && (
            <p className="text-red-400 text-sm mt-3">
              ❌ {(error as Error).message}
            </p>
          )}
          {successMsg && (
            <p className="text-green-400 text-sm mt-3">{successMsg}</p>
          )}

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