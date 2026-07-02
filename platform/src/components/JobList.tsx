"use client";

import { useEffect, useState } from "react";

type Job = {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string | null;
  budget: string | null;
  owner: { fullName: string };
};

export function JobList() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/jobs")
      .then((r) => r.json())
      .then((d) => setJobs(d.jobs ?? []));
  }, []);

  async function apply(jobId: string) {
    setMessage("");
    const res = await fetch(`/api/jobs/${jobId}/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Interested in this opportunity." }),
    });
    const data = await res.json();
    setMessage(res.ok ? "Application submitted." : (data.error ?? "Apply failed"));
  }

  if (!jobs.length) {
    return <p className="text-gray-500">No open jobs yet. Check back soon.</p>;
  }

  return (
    <div className="space-y-4">
      {message ? <p className="text-sm text-[#1e5656]">{message}</p> : null}
      {jobs.map((job) => (
        <article key={job.id} className="rounded-lg border p-5">
          <h2 className="font-bold text-[#1e5656]">{job.title}</h2>
          <p className="text-sm text-gray-500">
            {job.category}
            {job.location ? ` · ${job.location}` : ""}
            {job.budget ? ` · ${job.budget}` : ""}
          </p>
          <p className="mt-2 text-sm text-gray-700">{job.description}</p>
          <p className="mt-2 text-xs text-gray-500">Posted by {job.owner.fullName}</p>
          <button
            type="button"
            onClick={() => apply(job.id)}
            className="mt-3 rounded bg-[#cca043] px-4 py-2 text-sm font-semibold text-[#1e5656]"
          >
            Apply
          </button>
        </article>
      ))}
    </div>
  );
}
