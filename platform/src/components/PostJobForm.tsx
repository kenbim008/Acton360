"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function PostJobForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        description: form.get("description"),
        category: form.get("category"),
        location: form.get("location"),
        budget: form.get("budget"),
      }),
    });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setError(data.error ?? "Failed to post job");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-lg space-y-4">
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <label className="block">
        <span className="text-sm font-medium">Job title</span>
        <input name="title" required className="mt-1 w-full rounded border px-3 py-2" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Category</span>
        <select name="category" className="mt-1 w-full rounded border px-3 py-2" defaultValue="Healthcare">
          <option>Healthcare</option>
          <option>Cleaning</option>
          <option>Fitness & Wellness</option>
          <option>General</option>
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-medium">Description</span>
        <textarea name="description" required rows={5} className="mt-1 w-full rounded border px-3 py-2" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Location</span>
        <input name="location" className="mt-1 w-full rounded border px-3 py-2" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Budget</span>
        <input name="budget" className="mt-1 w-full rounded border px-3 py-2" placeholder="e.g. $500" />
      </label>
      <button
        type="submit"
        disabled={busy}
        className="w-full rounded bg-[#1e5656] py-3 font-semibold text-white disabled:opacity-50"
      >
        {busy ? "Posting…" : "Post a Job"}
      </button>
    </form>
  );
}
