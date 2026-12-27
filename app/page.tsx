import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Pricing from "../components/Pricing";
import FAQ, { questions } from "../components/FAQ";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import { site } from "../lib/site-config";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: site.name + " MVP development",
      url: site.url,
      offers: [
        {
          "@type": "Offer",
          name: "2-Day Frontend",
          price: Number(site.prototype.slice(1)),
          priceCurrency: "USD",
        },
        {
          "@type": "AggregateOffer",
          name: "Full MVP",
          lowPrice: site.minimum,
          highPrice: site.maximum,
          priceCurrency: "USD",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: questions.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
