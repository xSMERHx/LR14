"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../_lib/supabase";

export default function Page() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { data, error } = isRegister
        ? await supabase.auth.signUp({
            email,
            password,
          })
        : await supabase.auth.signInWithPassword({
            email,
            password,
          });

      if (error) {
        setMessage(error.message);
      } else if (data.session) {
        router.push("/account");
        router.refresh();
      } else {
        setMessage("Check your email to confirm registration.");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-4xl text-accent-400 text-center mb-10">
        {isRegister ? "Create an account" : "Sign in"}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-primary-900 border border-primary-800 p-8 space-y-6"
      >
        <div>
          <label className="block mb-2">Email address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-primary-200 text-primary-950 px-4 py-3"
          />
        </div>

        <div>
          <label className="block mb-2">Password</label>
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-primary-200 text-primary-950 px-4 py-3"
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-accent-500 text-primary-950 py-4 font-semibold hover:bg-accent-600 transition-colors disabled:opacity-50"
        >
          {loading
            ? "Please wait..."
            : isRegister
            ? "Create account"
            : "Sign in"}
        </button>

        {message && (
          <p className="text-accent-400 text-center">
            {message}
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            setMessage("");
          }}
          className="w-full text-primary-200 hover:text-accent-400"
        >
          {isRegister
            ? "Already have an account? Sign in"
            : "Don't have an account? Register"}
        </button>
      </form>
    </div>
  );
}
