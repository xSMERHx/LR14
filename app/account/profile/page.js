"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../_lib/supabase";
import Link from "next/link";

export default function Page() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [nationality, setNationality] = useState("");
  const [nationalID, setNationalID] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          setError("Please sign in.");
          return;
        }

        setEmail(user.email);

        const { data, error } = await supabase
          .from("guests")
          .select("*")
          .eq("email", user.email)
          .maybeSingle();

        if (error) throw error;

        if (data) {
          setFullName(data.fullName || "");
          setNationality(data.nationality || "");
          setNationalID(data.nationalID || "");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  async function saveProfile(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) throw new Error("Please sign in.");

      const { data: guest, error: guestError } = await supabase
        .from("guests")
        .select("id")
        .eq("email", user.email)
        .maybeSingle();

      if (guestError) throw guestError;

      const profile = {
        fullName,
        nationality,
        nationalID
      };

      let result;

      if (guest) {
        result = await supabase
          .from("guests")
          .update(profile)
          .eq("id", guest.id)
          .select("id")
          .single();
      } else {
        result = await supabase
          .from("guests")
          .insert({ ...profile, email: user.email })
          .select("id")
          .single();
      }

      if (result.error) throw result.error;

      setMessage("Profile successfully updated!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-6xl w-full mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-10">

      <aside className="border-r border-primary-800 pr-5">
        <nav className="flex flex-col gap-3">
          <Link href="/account" className="p-4 hover:bg-primary-900">
            Home
          </Link>

          <Link href="/account/reservations" className="p-4 hover:bg-primary-900">
            Reservations
          </Link>

          <Link href="/account/profile" className="p-4 bg-primary-900">
            Guest profile
          </Link>
        </nav>
      </aside>

      <section>
        <h1 className="text-4xl text-accent-400 mb-6">
          Update your guest profile
        </h1>

        <p className="mb-8 text-primary-200">
          Keep your personal information up to date.
        </p>

        {loading ? (
          <p>Loading profile...</p>
        ) : (
          <form
            onSubmit={saveProfile}
            className="bg-primary-900 border border-primary-800 p-8 space-y-6"
          >
            <div>
              <label className="block mb-2">Full name</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-primary-200 text-primary-950 p-3"
              />
            </div>

            <div>
              <label className="block mb-2">Email address</label>
              <input
                value={email}
                disabled
                className="w-full bg-primary-200 text-primary-950 p-3 opacity-60"
              />
            </div>

            <div>
              <label className="block mb-2">Nationality</label>
              <input
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                placeholder="Ukraine"
                className="w-full bg-primary-200 text-primary-950 p-3"
              />
            </div>

            <div>
              <label className="block mb-2">National ID</label>
              <input
                value={nationalID}
                onChange={(e) => setNationalID(e.target.value)}
                className="w-full bg-primary-200 text-primary-950 p-3"
              />
            </div>

            {message && (
              <p className="text-green-400">{message}</p>
            )}

            {error && (
              <p className="text-red-400">{error}</p>
            )}

            <button
              disabled={saving || !email}
              className="bg-accent-500 text-primary-950 px-8 py-4 font-semibold hover:bg-accent-600 disabled:opacity-50"
            >
              {saving ? "Updating..." : "Update profile"}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
