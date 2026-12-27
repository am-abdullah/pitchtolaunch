import { Book } from "./Common";
import { site } from "../lib/site-config";
export default function CTA() {
  return (
    <section
      id="book"
      className="wrap rounded-3xl bg-[#102c24] text-center text-white"
    >
      <h2>Ready to see your idea come to life in 48 hours?</h2>
      <p className="mx-auto max-w-xl mb-7 text-white/80">
        Pick a 15–30 minute slot that works for you. Tell us what you're
        building, and we'll map out your {site.prototype} frontend prototype.
      </p>
      <Book>Book Your Free Call Now</Book>
    </section>
  );
}
