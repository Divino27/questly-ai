"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../../services/authService";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  async function handleLogin() {
    setLoading(true);
    setError("");

    try {
      await login(email, password);

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center">
          Questly AI
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Sign in to continue
        </p>

        <div className="mt-8">

          <label>Email</label>

          <input
            type="email"
            className="border rounded-lg w-full p-3 mt-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

        </div>

        <div className="mt-5">

          <label>Password</label>

          <input
            type="password"
            className="border rounded-lg w-full p-3 mt-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

        </div>

        {error && (
          <div className="mt-4 text-red-600">
            {error}
          </div>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg w-full py-3 mt-8"
        >
          {loading ? "Signing In..." : "Login"}
        </button>

      </div>

    </div>
  );
}