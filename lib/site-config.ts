export const site = {
  name: "PitchToLaunch",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pitchtolaunch.pages.dev",
  booking: "https://calendar.app.google/STKhB9Qgk1pGQwYBA",
  prototype: "$100",
  minimum: 1000,
  maximum: 5000,
  get range() {
    return [this.minimum, this.maximum]
      .map((n) => "$" + n.toLocaleString("en-US"))
      .join("–");
  },
};
export const links = ["How It Works", "Pricing", "FAQ"];
