import { Check, ShieldCheck, CodeXml, Timer, Users } from "lucide-react";
import { site } from "../lib/site-config";
import { Book } from "./Common";
const offers = [
  {
    name: "2-Day Frontend Prototype",
    badge: "Start Here",
    price: site.prototype,
    features: [
      "Delivered in 48 hours",
      "Responsive, modern frontend UI",
      "Ideal for testing, demos & investor pitches",
      "Zero obligation to continue",
    ],
    action: `Book Call to Start (${site.prototype})`,
  },
  {
    name: "Full MVP Build",
    badge: "Best Value",
    price: site.range,
    features: [
      "Delivered in max 2 weeks",
      "Full-stack web app (frontend + backend + DB)",
      "Authentication, core workflows & deployment",
      "Price locked based on scope agreed after your prototype",
    ],
    action: "Discuss Your MVP Scope",
  },
];
const benefits = [
  { Icon: ShieldCheck, label: "De-risk before spending thousands" },
  { Icon: CodeXml, label: "Real code, not just static slides" },
  { Icon: Timer, label: "Built for speed (2 days / 2 weeks)" },
  { Icon: Users, label: "Direct call with builders, not account managers" },
];
export default function Pricing() {
  return (
    <>
      <section id="pricing" className="bg-emerald-50/50">
        <div className="wrap max-w-5xl">
          <h2>Pricing &amp; Timeline</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {offers.map((offer, index) => (
              <article
                className="flex flex-col"
                key={offer.name}
                style={{ borderColor: index ? "#00835e" : undefined }}
              >
                <strong className="text-emerald-700 text-sm">
                  {offer.badge}
                </strong>
                <h3>{offer.name}</h3>
                <b className="text-3xl tracking-tight">
                  {offer.price}{" "}
                  {!index && (
                    <small className="text-sm tracking-normal">One-Time</small>
                  )}
                </b>
                <ul className="my-7 grow">
                  {offer.features.map((feature) => (
                    <li key={feature} className="flex gap-2 mb-3">
                      <Check className="shrink-0 text-emerald-700" size={20} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Book>{offer.action}</Book>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap">
        <h2>Why Founders Choose This Approach</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center font-semibold">
          {benefits.map(({ Icon, label }) => (
            <div key={label}>
              <Icon className="mx-auto mb-4 text-emerald-700" />
              {label}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
