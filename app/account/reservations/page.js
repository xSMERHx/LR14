"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../_lib/supabase";
import Image from "next/image";
import Link from "next/link";

export default function Page() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [guests, setGuests] = useState(1);
  const [observations, setObservations] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setError("Please sign in.");
        return;
      }

      const { data: guest, error: guestError } = await supabase
        .from("guests")
        .select("id")
        .eq("email", user.email)
        .maybeSingle();

      if (guestError) throw guestError;
      if (!guest) return;

      const { data, error } = await supabase
        .from("bookings")
        .select("*, cabins(name, image, maxCapacity)")
        .eq("guestId", guest.id)
        .order("startDate");

      if (error) throw error;

      setBookings(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function deleteBooking(id) {
    if (!window.confirm("Delete this reservation?")) return;

    setBusy(true);
    setError("");

    try {
      const { error } = await supabase
        .from("bookings")
        .delete()
        .eq("id", id)
        .select("id")
        .single();

      if (error) throw error;

      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function startEditing(booking) {
    setEditing(booking.id);
    setGuests(booking.numGuests);
    setObservations(booking.observations || "");
  }

  async function saveBooking(id) {
    setBusy(true);
    setError("");

    try {
      const { error } = await supabase
        .from("bookings")
        .update({
          numGuests: guests,
          observations: observations
        })
        .eq("id", id)
        .select("id")
        .single();

      if (error) throw error;

      setEditing(null);
      await loadBookings();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-6xl w-full mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-10">

      <aside className="border-r border-primary-800 pr-5">
        <nav className="flex flex-col gap-3">
          <Link href="/account" className="p-4 hover:bg-primary-900">
            Home
          </Link>

          <Link href="/account/reservations" className="p-4 bg-primary-900">
            Reservations
          </Link>

          <Link href="/account/profile" className="p-4 hover:bg-primary-900">
            Guest profile
          </Link>
        </nav>
      </aside>

      <section>
        <h1 className="text-4xl text-accent-400 mb-8">
          Your reservations
        </h1>

        {loading && <p>Loading reservations...</p>}

        {error && (
          <p className="text-red-400 mb-6">{error}</p>
        )}

        {!loading && !error && bookings.length === 0 && (
          <p>
            You have no reservations yet.{" "}
            <Link href="/cabins" className="text-accent-500 underline">
              Explore our luxury cabins
            </Link>
          </p>
        )}

        <div className="space-y-6">
          {bookings.map((booking) => (
            <div key={booking.id}
              className="border border-primary-800 bg-primary-900">

              <div className="flex">
                <div className="relative w-48 min-h-48 shrink-0">
                  <Image
                    src={booking.cabins?.image || "/bg.png"}
                    alt="Cabin"
                    fill
                    sizes="192px"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 flex-1">
                  <h2 className="text-2xl text-accent-400 mb-4">
                    Cabin {booking.cabins?.name}
                  </h2>

                  <p className="mb-2">
                    {booking.startDate} - {booking.endDate}
                  </p>

                  <p className="mb-2">
                    {booking.numNights} nights - {booking.numGuests} guests
                  </p>

                  <p className="text-xl text-accent-400 mb-3">
                    Total: ${booking.totalPrice}
                  </p>

                  <p>Status: {booking.status}</p>

                  <div className="flex gap-3 mt-5">
                    <button
                      disabled={busy}
                      onClick={() => startEditing(booking)}
                      className="bg-accent-500 text-primary-950 px-5 py-2 hover:bg-accent-600">
                      Edit
                    </button>

                    <button
                      disabled={busy}
                      onClick={() => deleteBooking(booking.id)}
                      className="border border-red-500 text-red-400 px-5 py-2 hover:bg-red-950">
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {editing === booking.id && (
                <div className="p-6 border-t border-primary-800">
                  <h3 className="text-xl text-accent-400 mb-5">
                    Edit reservation
                  </h3>

                  <label className="block mb-2">
                    Number of guests
                  </label>

                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="bg-primary-200 text-primary-950 w-full p-3 mb-5">

                    {Array.from(
                      { length: booking.cabins?.maxCapacity || 1 },
                      (_, i) => i + 1
                    ).map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>

                  <label className="block mb-2">
                    Special requests
                  </label>

                  <textarea
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    className="bg-primary-200 text-primary-950 w-full p-3 mb-5"
                  />

                  <div className="flex gap-4">
                    <button
                      disabled={busy}
                      onClick={() => saveBooking(booking.id)}
                      className="bg-accent-500 text-primary-950 px-6 py-3">
                      Save changes
                    </button>

                    <button
                      disabled={busy}
                      onClick={() => setEditing(null)}
                      className="border border-primary-500 px-6 py-3">
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
