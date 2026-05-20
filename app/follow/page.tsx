"use client";

import { useState } from "react";
import Nav from "@/app/nav";
import { siteConfig } from "@/app/site.config";

export default function Follow() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const base = siteConfig.links.substack.replace(/\/$/, "");
    const url = `${base}/subscribe?email=${encodeURIComponent(email)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="flex min-h-screen flex-col">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-full max-w-sm">
        <p className="text-base font-light leading-relaxed text-neutral-500">
          Get an email whenever there&apos;s a new post.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex items-end gap-2"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full border-b border-neutral-300 bg-transparent px-1 py-2 text-center text-base outline-none transition-colors focus:border-neutral-900"
          />
          <button
            type="submit"
            className="shrink-0 border-b border-neutral-300 px-1 py-2 text-sm uppercase tracking-[0.18em] text-neutral-500 transition-colors hover:border-neutral-900 hover:text-neutral-900"
          >
            Join
          </button>
        </form>
        </div>
      </div>

      <Nav />
    </main>
  );
}
