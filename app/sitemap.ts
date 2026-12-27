import { site } from "../lib/site-config";

export const dynamic = "force-static";

export default function sitemap() {
  return [{ url: site.url + "/" }];
}
