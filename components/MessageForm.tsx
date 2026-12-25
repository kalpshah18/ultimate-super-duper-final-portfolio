"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { Arrow } from "./Arrow";
import s from "./MessageForm.module.css";

/** No backend: the button opens the visitor's mail app with the message filled in. */
export function MessageForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const subject = name.trim() ? `Hello from ${name.trim()}` : "Hello";
  const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  return (
    <div className={s.panel}>
      <h2 className={s.title}>Leave a message</h2>
      <div>
        <label htmlFor="name">Your name</label>
        <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className={s.grow}>
        <label htmlFor="message">Message</label>
        <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <a className={`group button ${s.send}`} href={href}>
        Open in your mail app <Arrow />
      </a>
    </div>
  );
}
