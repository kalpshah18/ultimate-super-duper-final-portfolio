import Link from "next/link";
import { Arrow } from "@/components/Arrow";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section style={{ flex: 1, padding: "clamp(40px, 5vw, 76px) var(--gutter)" }}>
      <h1 className="display">Page not found</h1>
      <p style={{ margin: "40px 0 24px" }}>This address does not match any page on the site.</p>
      <Link href="/" className="group action">
        <span className="line">Back to the home page</span>
        <Arrow />
      </Link>
    </section>
  );
}
