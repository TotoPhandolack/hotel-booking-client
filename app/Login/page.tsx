"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Login attempt with:", { email, password });
    // Authentication logic goes here
    router.push("/dashboard"); // Redirect after login
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full h-auto max-w-md p-6 bg-white rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-black flex justify-center">
          Account Login
        </h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-10 p-10">
          <div className="mb-4">
            <label className="block text-black text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              className="w-full mt-1 p-2 border border-gray-300 rounded-full focus:outline-none focus:ring-gray-800 focus:border-gray-800"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-black text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              className="w-full mt-1 p-2 border border-gray-300 rounded-full focus:outline-none focus:ring-gray-800 focus:border-gray-800"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gray-900 text-white p-2 rounded-full"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
