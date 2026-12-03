"use client";

import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useState, type FormEvent } from "react";
import BrandLogo from "@/components/BrandLogo";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Authentication logic goes here
    router.push("/dashboard"); // Redirect after login
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Card className="brand-panel mx-5 w-full max-w-md p-6 sm:p-8">
        <div className="mb-5 flex justify-center">
          <BrandLogo />
        </div>
        <h2 className="text-3xl font-bold text-foreground flex justify-center">
          Account Login
        </h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-6 p-2">
          <div className="mb-4">
            <Label
              htmlFor="login-email"
              className="block text-foreground text-sm font-medium"
            >
              Email
            </Label>
            <Input
              id="login-email"
              type="email"
              className="w-full mt-1 p-2 border border-input rounded-full focus:outline-none focus:ring-primary focus:border-primary"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <Label
              htmlFor="login-password"
              className="block text-foreground text-sm font-medium"
            >
              Password
            </Label>
            <Input
              id="login-password"
              type="password"
              className="w-full mt-1 p-2 border border-input rounded-full focus:outline-none focus:ring-primary focus:border-primary"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-primary text-white px-5 py-3 rounded-full transition-colors hover:bg-primary/90"
          >
            Login
          </Button>
        </form>
      </Card>
    </div>
  );
}
