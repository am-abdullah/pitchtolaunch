import { Brand, Links, Book } from "./Common";
import { site } from "../lib/site-config";
export default function Footer() {
  return (
    <footer className="wrap flex flex-wrap justify-between items-center gap-6 text-sm">
      <div>
        <Brand />
        <p>MVP development for founders.</p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
        <Links />
        <Book>Book a Call</Book>
      </nav>
      <small>© 2026 {site.name}. All rights reserved.</small>
    </footer>
  );
}
