import { site } from "../lib/site-config";
export default function sitemap() {
  return [{ url: site.url + "/" }];
}
