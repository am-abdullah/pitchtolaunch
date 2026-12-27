import { site } from "../lib/site-config";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site.url + "/sitemap.xml",
  };
}
