import { Plus } from "lucide-react";
import { site } from "../lib/site-config";
export const questions = [
  [
    "What happens during the 15–30 minute call?",
    "You walk us through your idea, your audience and the problem you want to solve. Together we pick the most important workflow to prototype.",
  ],
  [
    `What do I actually get for ${site.prototype} in 2 days?`,
    "You get a responsive, clickable website with the screens we agreed on. You can demo it to investors and test it with users. Live data and backend functionality come with the full build.",
  ],
  [
    `Am I forced to buy the full MVP after the ${site.prototype} frontend?`,
    "No. You can keep the prototype, collect feedback and decide when or whether to continue.",
  ],
  [
    `How is the ${site.range} MVP price determined?`,
    "We review the workflows, integrations and data requirements with you after the prototype. You approve a fixed price before development begins.",
  ],
  [
    "Do I own the code?",
    "Yes. Once you pay for a stage, you own the custom code we deliver for that stage. Third-party libraries retain their original licenses.",
  ],
];
export default function FAQ() {
  return (
    <section id="faq" className="wrap max-w-3xl border-t border-black/10">
      <h2>Frequently Asked Questions</h2>
      {questions.map(([question, answer]) => (
        <details key={question} className="group border-b border-black/10 py-5">
          <summary className="flex items-center justify-between gap-4 cursor-pointer font-semibold">
            {question}
            <Plus className="shrink-0 group-open:rotate-45" />
          </summary>
          <p className="mt-3">{answer}</p>
        </details>
      ))}
    </section>
  );
}
