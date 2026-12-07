"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200";

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    // No database yet. Later, this is where we'll send the form data to a server.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"
      >
        <p className="text-4xl" aria-hidden="true">✅</p>
        <p className="mt-3 text-lg font-semibold text-emerald-800">
          Thanks! We&apos;ll message you on WhatsApp in a few seconds.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
          Your name
        </label>
        <input id="name" name="name" required className={inputClass} placeholder="e.g. Ahmed" />
      </div>

      <div>
        <label htmlFor="whatsapp" className="mb-1 block text-sm font-medium text-slate-700">
          WhatsApp number
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          required
          className={inputClass}
          placeholder="+971 50 123 4567"
        />
      </div>

      <div>
        <label htmlFor="service" className="mb-1 block text-sm font-medium text-slate-700">
          Service needed
        </label>
        <select id="service" name="service" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Choose a service
          </option>
          <option>AC repair</option>
          <option>AC servicing</option>
          <option>AC installation</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="area" className="mb-1 block text-sm font-medium text-slate-700">
            Area in Dubai
          </label>
          <input id="area" name="area" required className={inputClass} placeholder="e.g. JLT, Al Barsha" />
        </div>

        <div>
          <label htmlFor="time" className="mb-1 block text-sm font-medium text-slate-700">
            Preferred time
          </label>
          <select id="time" name="time" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Choose a time
            </option>
            <option>As soon as possible</option>
            <option>Morning (8am – 12pm)</option>
            <option>Afternoon (12pm – 5pm)</option>
            <option>Evening (5pm – 10pm)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Message <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          className={inputClass}
          placeholder="Tell us what's wrong, e.g. AC not cooling"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-sky-600 px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-200"
      >
        Get a quick quote
      </button>
    </form>
  );
}
