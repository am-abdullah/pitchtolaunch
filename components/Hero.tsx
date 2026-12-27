import { Zap, ArrowDown, CircleCheck } from "lucide-react";
import { Book } from "./Common";
import { site } from "../lib/site-config";
export default function Hero() {
  return (
    <>
      <section className="hero text-center">
        <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 text-emerald-800 text-sm font-medium">
          <Zap size={15} fill="currentColor" />
          From Idea to Live Frontend in 48 Hours
        </div>
        <h1>
          Validate Your Idea for <span>{site.prototype}.</span>
          <br /> Launch Your Full MVP in <span>2 Weeks.</span>
        </h1>
        <p className="max-w-[660px] mx-auto">
          Book a free 15–30 minute call to share your vision. We'll ship a
          custom frontend website in 2 days for {site.prototype}—no long-term
          commitment. Love it? We'll build your full MVP in max 2 weeks ($
          {site.minimum / 1000}k–${site.maximum / 1000}k).
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8 text-base">
          <Book>Book Free 15–30 Min Call</Book>
          <a href="#pricing" className="btn secondary">
            See Pricing &amp; Timeline <ArrowDown size={17} />
          </a>
        </div>
      </section>
      <div className="flex justify-center flex-wrap gap-x-10 gap-y-3 border-b border-black/10 py-6 px-4 font-medium text-sm">
        {[
          `2-Day Frontend (${site.prototype})`,
          "Max 2-Week Full MVP",
          "Fixed Transparent Pricing",
          "Zero Risk",
        ].map((item) => (
          <div key={item} className="flex gap-2 items-center">
            <CircleCheck size={18} className="text-emerald-700" />
            {item}
          </div>
        ))}
      </div>
    </>
  );
}
