import { Phone, PanelsTopLeft, Rocket } from "lucide-react";
import { site } from "../lib/site-config";
export default function HowItWorks() {
  const steps = [
    {
      Icon: Phone,
      title: "Free 15–30 Min Call",
      copy: "Share your thoughts, goals, and target users directly with our team. No sales fluff, just practical scoping.",
    },
    {
      Icon: PanelsTopLeft,
      title: `2-Day Frontend (${site.prototype})`,
      copy: "We design and code a clickable, responsive frontend website so you can see, test, and pitch your idea in 48 hours.",
    },
    {
      Icon: Rocket,
      title: "Full MVP in Max 2 Weeks",
      copy: `Love what you see? For ${site.range}, we wire up the backend, auth, database, and core features to get you launched fast.`,
    },
  ];
  return (
    <section id="how-it-works" className="wrap">
      <h2>How It Works</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map(({ Icon, title, copy }, index) => (
          <article key={title}>
            <div className="flex items-center justify-between text-emerald-700 text-xs tracking-widest font-bold">
              <Icon />
              STEP 0{index + 1}
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
