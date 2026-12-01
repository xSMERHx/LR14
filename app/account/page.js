"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../_lib/supabase";

export default function Page() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setUser(data.user);
      setLoading(false);
    }

    loadUser();
  }, [router]);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <div className="text-center py-20">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12">

      <aside className="border-r border-primary-800 pr-6 space-y-3">

        <Link
          href="/account"
          className="block bg-primary-900 px-5 py-4 hover:text-accent-400"
        >
          Home
        </Link>

        <Link
          href="/account/reservations"
          className="block px-5 py-4 hover:bg-primary-900 hover:text-accent-400"
        >
          Reservations
        </Link>

        <Link
          href="/account/profile"
          className="block px-5 py-4 hover:bg-primary-900 hover:text-accent-400"
        >
          Guest profile
        </Link>

        <button
          onClick={handleLogout}
          className="w-full text-left px-5 py-4 hover:bg-primary-900 hover:text-accent-400"
        >
          Sign out
        </button>

      </aside>

      <section>

        <h1 className="text-4xl text-accent-400 mb-8">
          Welcome to your account
        </h1>

        <div className="bg-primary-900 border border-primary-800 p-8">

          <h2 className="text-2xl text-accent-400 mb-5">
            Account information
          </h2>

          <p className="mb-4">
            Email: {user.email}
          </p>

          <p className="mb-8">
            Account status: Active
          </p>

          <Link
            href="/cabins"
            className="inline-block bg-accent-500 text-primary-950 px-8 py-4 font-semibold hover:bg-accent-600"
          >
            Explore luxury cabins
          </Link>

        </div>

      </section>

    </div>
  );
}
