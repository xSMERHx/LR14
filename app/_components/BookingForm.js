"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DayPicker } from "react-day-picker";
import { differenceInCalendarDays, format } from "date-fns";
import { supabase } from "../_lib/supabase";
import "react-day-picker/style.css";

export default function BookingForm({ cabin }) {
  const router = useRouter();

  const [range, setRange] = useState(undefined);
  const [guests, setGuests] = useState(1);
  const [observations, setObservations] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const nights =
    range?.from && range?.to
      ? differenceInCalendarDays(range.to, range.from)
      : 0;

  const price = cabin.regularPrice - cabin.discount;
  const total = nights * price;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  async function handleBooking() {
    if (nights < 1 || nights > 30 || loading) return;

    setLoading(true);
    setMessage("");

    try {
      const { data: authData } = await supabase.auth.getUser();
      const user = authData.user;

      if (!user) {
        router.push("/login");
        return;
      }

      let { data: guest, error: guestError } = await supabase
        .from("guests")
        .select("id")
        .eq("email", user.email)
        .maybeSingle();

      if (guestError) throw guestError;

      if (!guest) {
        const { data: newGuest, error } = await supabase
          .from("guests")
          .insert({
            email: user.email,
            fullName: user.email.split("@")[0],
          })
          .select("id")
          .single();

        if (error) throw error;

        guest = newGuest;
      }

      const { error } = await supabase
        .from("bookings")
        .insert({
          startDate: format(range.from, "yyyy-MM-dd"),
          endDate: format(range.to, "yyyy-MM-dd"),
          numNights: nights,
          numGuests: guests,
          cabinPrice: total,
          extrasPrice: 0,
          totalPrice: total,
          status: "unconfirmed",
          hasBreakfast: false,
          isPaid: false,
          observations: observations,
          cabinId: cabin.id,
          guestId: guest.id,
        });

      if (error) throw error;

      setMessage("Reservation successfully created!");
      setRange(undefined);
      setObservations("");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 border border-primary-800">

      <div className="p-6 flex flex-col items-center">
        <h3 className="text-xl text-accent-400 mb-6">
          Select your dates
        </h3>

        <DayPicker
          mode="range"
          selected={range}
          onSelect={setRange}
          disabled={{ before: today }}
          min={1}
          max={30}
        />

        <button
          onClick={() => setRange(undefined)}
          className="border border-primary-500 px-5 py-2 mt-4 hover:bg-primary-800"
        >
          Clear dates
        </button>

        <div className="bg-accent-500 text-primary-950 w-full p-5 mt-6 text-center">
          <p>${price} / night</p>

          <p className="text-2xl font-semibold">
            {nights} nights = ${total}
          </p>
        </div>
      </div>

      <div className="bg-primary-900 p-8">

        <h3 className="text-xl text-accent-400 mb-8">
          Reservation details
        </h3>

        <label className="block mb-2">
          Number of guests
        </label>

        <select
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="bg-primary-200 text-primary-950 w-full p-3 mb-6"
        >
          {Array.from(
            { length: cabin.maxCapacity },
            (_, i) => i + 1
          ).map((num) => (
            <option key={num} value={num}>
              {num} {num === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>

        <label className="block mb-2">
          Special requests
        </label>

        <textarea
          value={observations}
          onChange={(e) => setObservations(e.target.value)}
          placeholder="Any special requests?"
          className="bg-primary-200 text-primary-950 w-full p-3 h-28 mb-6"
        />

        <p className="text-xl mb-6">
          Total price: ${total}
        </p>

        <button
          disabled={nights < 1 || loading}
          onClick={handleBooking}
          className="bg-accent-500 text-primary-950 px-8 py-4 w-full font-semibold hover:bg-accent-600 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? "Booking..." : "Reserve now"}
        </button>

        {message && (
          <p className="mt-5 text-center text-accent-400">
            {message}
          </p>
        )}

      </div>
    </div>
  );
}
