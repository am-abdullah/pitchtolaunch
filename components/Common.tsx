import { ArrowUpRight, MountainSnow } from "lucide-react";
import { site, links } from "../lib/site-config";

export function Brand() {
  return (
    <a
      href="#"
      className="flex items-center gap-2 font-bold text-xl tracking-tight"
    >
      <MountainSnow size={34} strokeWidth={2.6} className="text-emerald-700" />
      {site.name}
    </a>
  );
}
export function Links() {
  return links.map((label) => (
    <a
      key={label}
      href={"#" + label.toLowerCase().replaceAll(" ", "-")}
      className="hover:text-emerald-700"
    >
      {label}
    </a>
  ));
}
export function Book({ children }: { children: React.ReactNode }) {
  return (
    <a
      className="btn"
      href={site.booking}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
