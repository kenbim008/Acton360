"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminReviewForm() {
  const router = useRouter();
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/admin/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment, rating }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMsg(data.error ?? "Failed");
      return;
    }
    setComment("");
    setMsg("Review published on homepage.");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="mb-10 rounded border p-4">
      <h2 className="mb-3 font-semibold text-[#1e5656]">Add customer review</h2>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
        rows={3}
        className="mb-2 w-full rounded border px-3 py-2 text-sm"
        placeholder="Review text (word-for-word from acton360.com)"
      />
      <label className="mb-3 flex items-center gap-2 text-sm">
        Rating
        <input
          type="number"
          min={1}
          max={5}
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-16 rounded border px-2 py-1"
        />
      </label>
      <button
        type="submit"
        className="rounded bg-[#1e5656] px-4 py-2 text-sm text-white"
      >
        Publish review
      </button>
      {msg ? <p className="mt-2 text-sm text-[#1e5656]">{msg}</p> : null}
    </form>
  );
}
