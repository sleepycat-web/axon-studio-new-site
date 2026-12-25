import { useState } from "react";
import { Plus } from "lucide-react";

interface Question {
  id: string;
  title: string;
  answer: string;
}

const questions: Question[] = [
  {
    id: "faq-1",
    title: "How long does it take to build a custom system for my business?",
    answer:
      "Most projects take between 4 to 8 weeks from process mapping to deployment, depending on the scope and complexity of the system. After your discovery call, we'll give you a clear timeline based on what your business actually needs, not a generic package.",
  },
  {
    id: "faq-2",
    title: "Do I own the software once it's built?",
    answer:
      "Yes. The software we build is yours, your code, your data, nothing held hostage. Most clients keep us on for hosting, support and ongoing improvements since we know the system best, but that's a partnership you choose, not a contract that traps you.",
  },
  {
    id: "faq-3",
    title: "Our processes aren't documented yet. Can you still help us?",
    answer:
      "That's actually where most engagements start. Process mapping is a core part of how we work. We document your workflows and define SOPs with you before writing a single line of code, so the system fits how your business actually runs.",
  },
  {
    id: "faq-4",
    title: "Do you just build the software, or help us roll it out too?",
    answer:
      "Deployment and team training are part of every project. A system only creates value once your team is actually using it, so we stay involved through go-live and the weeks after to make sure adoption sticks.",
  },
  {
    id: "faq-5",
    title: "How is pricing structured for a custom software project?",
    answer:
      "Pricing depends on the scope of the system, whether it's a single internal tool or a multi-location platform. We walk you through a clear, itemised estimate during your discovery call, with no hidden costs added later.",
  },
  {
    id: "faq-6",
    title: "Can the system grow with us if we open new branches or franchise?",
    answer:
      "Yes, that's exactly what we design for. Our platforms are built with multi-location and franchise growth in mind from day one, so adding a new branch means switching on a new outlet, not rebuilding your operations from scratch.",
  },
  {
    id: "faq-7",
    title: "What happens after launch? Do you offer ongoing support?",
    answer:
      "Yes. We offer post-launch support and are available to extend or adjust the system as your business evolves. A number of our clients started with a single project and have grown with us into long-term partnerships.",
  },
];

const Faq = () => {
  // Each answer opens on its own, so opening one never closes another and shifts the page
  const [opened, setOpened] = useState<string[]>([]);

  const toggle = (id: string) =>
    setOpened((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));

  return (
    <section id="faq" className="scroll-mt-8 py-12 text-white sm:py-32">
      <div className="site-container grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:col-span-5">
          <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            Frequently asked questions
          </h2>
          <p className="mt-6 max-w-md text-lg leading-7 text-neutral-400">
            Find answers to common questions about our services and processes.
          </p>
        </div>

        <div className="border-t border-white/[0.12] lg:col-span-7">
          {questions.map((faq) => {
            const open = opened.includes(faq.id);
            return (
              <div key={faq.id} className="border-b border-white/[0.12]">
                <h3>
                  <button
                    type="button"
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium leading-7 text-white sm:text-xl"
                    aria-controls={faq.id}
                    aria-expanded={open}
                    onClick={() => toggle(faq.id)}
                  >
                    {faq.title}
                    <Plus
                      size={24}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={`shrink-0 text-neutral-400 transition-[transform,color] duration-300 group-hover:text-white ${open ? "rotate-45" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={faq.id}
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-8 text-lg leading-7 text-neutral-400">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
