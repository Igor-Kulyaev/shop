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
import { useRouter } from "next/navigation";
import { useState } from "react";

// ✅ Schema for login
const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginData = z.infer<typeof loginSchema>;

const loginRequest = async (data: LoginData) => {
  const res = await fetch("http://localhost:3100/api/accounts");
  if (!res.ok) throw new Error("Failed to fetch accounts");

  const accounts = await res.json();
  const user = accounts.find(
    (acc: any) =>
      acc.email === data.email && acc.password === data.password
  );

  if (!user) throw new Error("Invalid email or password");

  // Simulate session storage
  localStorage.setItem("user", JSON.stringify(user));
  return user;
};

export default function LoginPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({ resolver: zodResolver(loginSchema) });

  const { mutate, isPending } = useMutation({
    mutationFn: loginRequest,
    onSuccess: (user) => {
      setErrorMsg("");
      // Notify app about new user
      window.dispatchEvent(new Event("user-changed"));
      router.push("/");
    },
    onError: (err: any) => setErrorMsg(err.message),
  });

  const onSubmit = (data: LoginData) => mutate(data);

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

      {/* Right (Login Form) */}
      <div className="md:w-1/2 w-full flex items-center justify-center md:px-10 py-12">
        <div className="w-full max-w-md">
          <h1 className="text-h4 md:text-h3 lg:text-h2 font-bold mb-4">
            Log In
          </h1>
          <p className="text-[#CCC] mb-8">
            Welcome back! Please enter your credentials to continue.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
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

            <Button
              type="submit"
              className="bg-[#A259FF] hover:bg-[#8b3dff] text-white w-full py-3 rounded-xl font-semibold"
              text={isPending ? "Logging in..." : "Log In"}
              disabled={isPending}
            />
          </form>

          {errorMsg && (
            <p className="text-red-400 text-sm mt-3">❌ {errorMsg}</p>
          )}

          <p className="text-center text-sm text-[#CCC] mt-6">
            Don’t have an account?{" "}
            <Link href="/create-account-desktop" className="text-[#A259FF] hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}