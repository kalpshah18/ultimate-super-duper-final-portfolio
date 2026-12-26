import type { Metadata } from "next";
import Image from "next/image";
import { Arrow } from "@/components/Arrow";
import { Footer } from "@/components/Footer";
import pageOne from "@/public/images/transcript-1.png";
import pageTwo from "@/public/images/transcript-2.png";
import s from "./transcript.module.css";

const pdf = "/assets/Transcript.pdf";

// Reachable by address only: not in the nav or sitemap, and kept out of search.
export const metadata: Metadata = {
  title: "Transcript",
  description: "Academic transcript of Kalp Shah, IIT Gandhinagar.",
  alternates: { canonical: "/transcript" },
  robots: { index: false, follow: true },
};

export default function TranscriptPage() {
  return (
    <>
      <section className={s.top}>
        <h1 className={`display ${s.heading}`}>Transcript</h1>
        <div className={s.row}>
          <p>IIT Gandhinagar, B.Tech in Electrical Engineering. Issued 14 July 2026.</p>
          <div className={s.actions}>
            <a className={`group button ${s.open}`} href={pdf}>
              Open the PDF <Arrow />
            </a>
            <a className={`button ${s.download}`} href={pdf} download="Kalp_Shah_Transcript.pdf">
              Download
            </a>
          </div>
        </div>
      </section>

      <section className={s.pages} aria-label="Transcript pages">
        <a href={pdf}>
          <Image
            src={pageOne}
            alt="Transcript page 1: courses, credits and grades for each semester. Opens the PDF, which has selectable text."
            preload
            sizes="(max-width: 1040px) 100vw, 960px"
            className={s.page}
          />
        </a>
        <a href={`${pdf}#page=2`}>
          <Image
            src={pageTwo}
            alt="Transcript page 2: how IIT Gandhinagar grades are awarded, in Hindi and English. Opens the PDF."
            sizes="(max-width: 1040px) 100vw, 960px"
            className={s.page}
          />
        </a>
      </section>

      <Footer />
    </>
  );
}
