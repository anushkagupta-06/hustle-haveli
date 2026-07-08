"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { registerApi, verifyEmailApi, loginApi, type Role } from "@/api/auth";

export default function AuthPage() {
  const { setUser } = useAuth();
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [otpMode, setOtpMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    role: "STUDENT" as Role,
    otp: "",
  });

  const handleChange = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);

    try {
      if (mode === "signup") {
        if (!otpMode) {
          await registerApi({
            email: form.email,
            password: form.password,
            name: form.name,
            role: form.role,
          });
          setOtpMode(true);
          setInfo(
            "OTP sent to your email. If email does not arrive, check server logs."
          );
        } else {
          const res = await verifyEmailApi({
            email: form.email,
            otp: form.otp,
          });
          setUser(res.data.user);
          router.push("/student/dashboard");
        }
      } else {
        const res = await loginApi({
          email: form.email,
          password: form.password,
          role: form.role,
        });
        setUser(res.data.user);
        router.push("/student/dashboard");
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <div className="mb-6 flex gap-2">
        <button
          className={`px-4 py-2 rounded ${mode === "login" ? "bg-slate-800" : "bg-slate-700"}`}
          onClick={() => {
            setMode("login");
            setOtpMode(false);
            setError(null);
            setInfo(null);
          }}
        >
          Login
        </button>
        <button
          className={`px-4 py-2 rounded ${mode === "signup" ? "bg-slate-800" : "bg-slate-700"}`}
          onClick={() => {
            setMode("signup");
            setOtpMode(false);
            setError(null);
            setInfo(null);
          }}
        >
          Signup
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" && !otpMode && (
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={handleChange("name")}
            className="w-full rounded border px-3 py-2"
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange("email")}
          className="w-full rounded border px-3 py-2"
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange("password")}
          className="w-full rounded border px-3 py-2"
        />

        {mode === "signup" && otpMode && (
          <input
            type="text"
            placeholder="Enter OTP"
            value={form.otp}
            onChange={handleChange("otp")}
            className="w-full rounded border px-3 py-2"
          />
        )}

        {info && <p className="text-emerald-400">{info}</p>}
        {error && <p className="text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-slate-900 px-4 py-2 text-white"
        >
          {loading
            ? "Please wait..."
            : mode === "signup"
            ? otpMode
              ? "Verify OTP"
              : "Signup"
            : "Login"}
        </button>
      </form>
    </div>
  );
}