import type { Metadata } from "next";
import { CopyEmail } from "@/components/CopyEmail";
import { MessageForm } from "@/components/MessageForm";
import { SocialLinks } from "@/components/SocialLinks";
import { site } from "@/data/site";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: `Write to Kalp Shah at ${site.email}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className={s.page}>
      <div className={s.main}>
        <h1 className="display">Contact</h1>
        <div>
          <a className={s.email} href={`mailto:${site.email}`}>
            <span className="line">{site.email}</span>
          </a>
          <CopyEmail />
        </div>
        <SocialLinks />
      </div>
      <MessageForm />
    </div>
  );
}
