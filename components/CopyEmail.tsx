"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function CopyEmail() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Copied");
    } catch {
      setStatus("Copy was blocked");
    }
  }

  return (
    <div>
      <button type="button" className="chip" onClick={copy}>
        <span aria-live="polite">{status || "Copy address"}</span>
      </button>
    </div>
  );
}
