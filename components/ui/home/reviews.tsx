import React from "react";
import Image from "next/image";
type Testimonial = {
  name: string;
  description: string;
  image: string;
  message?: string;
  project?: string;
};

const testimonials: Testimonial[] = [
  // {
  //   name: "Government of Sikkim",
  //   description: "State Government, Sikkim",
  //   image: "/assets/logos/clients/sikkim.webp",
  //   message: "Axon Studio has been instrumental in modernizing our digital presence. Their expertise in web development and SEO has significantly improved our outreach and efficiency.",
  //   prominent: true,
  // },
  {
    name: "Clayo AI",
    description: "AI Call Screening Solutions, United States",
    image: "/assets/logos/clients/clayo.webp",
    message:
      "We were able to draw in the right audience and improve our online visibility thanks to Axon Studio's SEO work. Real results, a well-defined plan and seamless execution.",
  },
  // Hidden for now: no quote from Ask Insights yet, so the card says what we built.
  // When the quote arrives, put it in `message` and delete `project`.
  // {
  //   name: "Ask Insights",
  //   description: "HR & OB Consultancy, United Kingdom",
  //   image: "/assets/logos/clients/ask-insights.webp",
  //   project: "We designed and built the website for Ask Insights, an HR and organisational behaviour consultancy in the United Kingdom",
  // },
  {
    name: "Blackmont Consulting",
    description: "Consulting Firm, Global",
    image: "/assets/logos/clients/blackmont.webp",
    message:
      "This is the biggest project we have built at Blackmont, and I could not be prouder of the team behind it. A special thank you to Amlan Sarmah and the Axon Studio team for turning our vision into a platform students all over the world can now use.",
  },
  {
    name: "U First Coaching",
    description: "Life Coaching, United Kingdom",
    image: "/assets/logos/clients/u-first.webp",
    message:
      "I had the pleasure of working with Axon Studio to redesign my coaching's landing page. The insights and the client acquisition funnel have been incredibly helpful for me.",
  },
  {
    name: "Opinion: International Journal of Business Management",
    description: "Academic Journal, Australia",
    image: "/assets/logos/clients/opinion.webp",
    message:
      "Dear Axon Studio Team, On behalf of Opinion, I extend our sincerest appreciation for designing and developing the journal. We value your commitment, technical expertise and attention to the requirements of the project.",
  },
  {
    name: "Chai Mine",
    description: "Cafe Chain, India",
    image: "/assets/logos/clients/cm.webp",
    message:
      "We got connected by fate and good deeds. Amlan has always been in the most understanding position during my journey and helped me in the technicality of my business. Axon Studio👍",
  },
  {
    name: "Astita Media",
    description: "Content Agency, India",
    image: "/assets/logos/clients/astita.webp",
    message:
      "The Axon Studio team did a fantastic job with our website. Super easy to work with, quick delivery, and the end result fits our brand perfectly.",
  },
  {
    name: "Wordsmith Strategy Hub",
    description: "Consultancy & Training, India",
    image: "/assets/logos/clients/wordsmith.webp",
    message:
      "Amlan and his team understood our vision for Wordsmith, and the website reflects our identity. It was a pleasure working with Axon, and we wish them continued success.",
  },

  {
    name: "3 Hour Creator",
    description: "Creative Studio, India",
    image: "/assets/logos/clients/3-hour-creator.webp",
    message:
      "I called Amlan just one day before our opening and the very next morning our website is live. No one can match Team Axon's speed!",
  },

  {
    name: "Shree Shyam Mobile",
    description: "Mobile Retail Franchise, India",
    image: "/assets/logos/clients/ssm.webp",
    message:
      "Axon Studio brings your imagination to light with minimal follow ups, they do a great job and are open to further service and developments with no delay thats the best part.",
  },

  // {
  //   name: "Tukuche",
  //   description: "Restaurant Chain, India",
  //   image: "/assets/logos/clients/tk.webp",
  //   message:
  //     "Table Pro has streamlined our management and SOP. It's very user friendly and has helped our staff deliver exceptional service even during rush hours.",
  // },
];

const Reviews = () => {
  return (
    <section id="testimonials" className="scroll-mt-8 bg-neutral-925 py-12 text-white sm:py-32">
      <div className="site-container">
        <h2 className="display-lg">In our clients&apos; words</h2>
        <ul className="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <figure className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-white/[0.08] bg-neutral-875 p-5 sm:p-8">
                {testimonial.message ? (
                  <blockquote className="text-lg leading-7 text-neutral-200">
                    <p>&ldquo;{testimonial.message}&rdquo;</p>
                  </blockquote>
                ) : (
                  <p className="text-lg leading-7 text-neutral-200">{testimonial.project}</p>
                )}
                <figcaption className="flex items-center gap-3">
                  <Image
                    className="h-11 w-11 shrink-0 rounded-[10px] object-cover ring-1 ring-white/10"
                    src={testimonial.image}
                    alt={`Company logo for ${testimonial.name} - Axon Studio client (${testimonial.description})`}
                    width={44}
                    height={44}
                  />
                  <div className="min-w-0">
                    <div className="text-base font-medium leading-6 text-white">{testimonial.name}</div>
                    <div className="text-[length:min(3.2vw,14px)] leading-5 text-neutral-400 sm:text-sm">{testimonial.description}</div>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Reviews;
