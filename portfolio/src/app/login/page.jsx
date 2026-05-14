"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, TrendingUp } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await apiFetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (data.success) {
        localStorage.setItem("token", data.data.token);
        localStorage.setItem("user", JSON.stringify(data.data.investor));
        router.push("/dashboard");
      } else {
        setMessage(data.message || "Invalid Email or Password");
      }
    } catch (error) {
      setMessage(error.message || "Connection failed. Please check your server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08090b] text-white px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-9">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-white text-black mb-4">
            <TrendingUp size={28} />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">SIP Tracker</h1>
          <p className="text-gray-500 mt-2 font-medium">Welcome back to your portfolio desk.</p>
        </div>

        <div className="bg-[#101216] border border-white/10 p-8 rounded-lg shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder:text-gray-600 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/20"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500">
                  Password
                </label>
                <button type="button" className="text-xs text-sky-400 hover:text-sky-300 transition-colors">
                  Forgot?
                </button>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3.5 text-white placeholder:text-gray-600 outline-none transition-all focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/20"
              />
            </div>

            {message && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-300 text-sm py-3 px-4 rounded-lg text-center">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-black font-bold py-4 rounded-lg transition-colors hover:bg-gray-200 disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-gray-500 text-sm">
              New to the platform?{" "}
              <button
                onClick={() => router.push("/register")}
                className="text-white font-semibold hover:text-sky-300 transition-colors underline-offset-4 hover:underline"
              >
                Create an account
              </button>
            </p>
          </div>
        </div>

        <p className="text-center text-[10px] text-gray-600 uppercase tracking-[0.2em] mt-8">
          Secure Cloud Infrastructure • 256-bit AES
        </p>
      </div>
    </div>
  );
}
