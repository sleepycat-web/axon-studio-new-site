import React from "react";
import Image from "next/image";
const testimonials = [
  // {
  //   name: "Government of Sikkim",
  //   description: "State Government, Sikkim",
  //   image: "/assets/logos/sikkimlogo.png",
  //   message: "Axon Studio has been instrumental in modernizing our digital presence. Their expertise in web development and SEO has significantly improved our outreach and efficiency.",
  //   prominent: true,
  // },
  {
    name: "U First Coaching",
    description: "Life Coaching, United Kingdom",
    image: "/assets/logos/ufirstlogo.png",
    message:
      "I had the pleasure of working with Axon Studio to redesign my coaching's landing page. The insights and the client acquisition funnel have been incredibly helpful for me.",
  },
  {
    name: "Clayo AI",
    description: "AI Call Screening Solutions, United States",
    image: "/assets/logos/clayologo.jpg",
    message:
      "We were able to draw in the right audience and improve our online visibility thanks to Axon Studio's SEO work. Real results, a well-defined plan and seamless execution.",
  },
  {
    name: "Blackmont Consulting",
    description: "Consulting Firm, Global",
    image: "/assets/logos/blcklogo.png",
    message:
      "This is the biggest project we have built at Blackmont, and I could not be prouder of the team behind it. A special thank you to Amlan Sarmah and the Axon Studio team for turning our vision into a platform students all over the world can now use.",
  },
  {
    name: "Opinion: International Journal of Business Management",
    description: "Academic Journal, Australia",
    image: "/assets/logos/opinionlogo.png",
    message:
      "Dear Axon Studio Team, On behalf of Opinion, I extend our sincerest appreciation for designing and developing the journal. We value your commitment, technical expertise and attention to the requirements of the project.",
  },
  {
    name: "Chai Mine",
    description: "Cafe Chain, India",
    image: "/assets/logos/cmlogo.png",
    message:
      "We got connected by fate and good deeds. Amlan has always been in the most understanding position during my journey and helped me in the technicality of my business. Axon Studio👍",
  },
  {
    name: "Astita Media",
    description: "Content Agency, India",
    image: "/assets/logos/astitalogo.png",
    message:
      "The Axon Studio team did a fantastic job with our website. Super easy to work with, quick delivery, and the end result fits our brand perfectly.",
  },
  {
    name: "Wordsmith Strategy Hub",
    description: "Consultancy & Training, India",
    image: "/assets/logos/wordsmithlogo.png",
    message:
      "Amlan and his team understood our vision for Wordsmith, and the website reflects our identity. It was a pleasure working with Axon, and we wish them continued success.",
  },

  {
    name: "3 Hour Creator",
    description: "Creative Studio, India",
    image: "/assets/logos/3hclogo.png",
    message:
      "I called Amlan just one day before our opening and the very next morning our website is live. No one can match Team Axon's speed!",
  },

  {
    name: "Shree Shyam Mobile",
    description: "Mobile Retail Franchise, India",
    image: "/assets/logos/ssmlogo.jpg",
    message:
      "Axon Studio brings your imagination to light with minimal follow ups, they do a great job and are open to further service and developments with no delay thats the best part.",
  },

  // {
  //   name: "Tukuche",
  //   description: "Restaurant Chain, India",
  //   image: "/assets/logos/tklogo.png",
  //   message:
  //     "Table Pro has streamlined our management and SOP. It's very user friendly and has helped our staff deliver exceptional service even during rush hours.",
  // },
];

const Reviews = () => {
  return (
    <section id="testimonials" className="py-20 sm:py-28 relative text-white overflow-hidden">
      {/* Gradient dividers */}
      <div className="absolute top-0 left-0 right-0 section-divider"></div>
      <div className="absolute bottom-0 left-0 right-0 section-divider"></div>

      {/* Background orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 orb-gradient orb-secondary opacity-30"></div>
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 orb-gradient orb-primary opacity-30"></div>

      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl lg:px-8 relative">
        <div className="flex flex-col items-center gap-16 sm:gap-20">
          {/* Section header */}
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-widest text-accent-400">
              Testimonials
            </span>
            <h2 className="mt-4 mx-auto max-w-3xl text-center text-3xl font-normal tracking-tight sm:text-4xl lg:text-5xl">
              What our clients <span className="gradient-text-subtle">actually say</span>
            </h2>
            <p className="mt-4 text-neutral-400 text-lg max-w-2xl mx-auto">
              The people we&apos;ve built for, in their own words.
            </p>
          </div>

          {/* Testimonials grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <figure
                key={index}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 flex flex-col gap-6 group"
              >
                {/* Quote */}
                <blockquote className="text-neutral-300 text-base sm:text-lg leading-relaxed flex-1">
                  <p>&ldquo;{testimonial.message}&rdquo;</p>
                </blockquote>

                {/* Author */}
                <figcaption className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-white/5">
                  <Image
                    className="rounded-full shrink-0"
                    src={testimonial.image}
                    alt={`Company logo for ${testimonial.name} - Axon Studio client (${testimonial.description})`}
                    width={48}
                    height={48}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-base font-normal group-hover:text-accent-300 transition-colors">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-neutral-500 mt-0.5 leading-snug">
                      {testimonial.description}
                    </div>
                  </div>
                  <div
                    className="flex flex-row gap-0.5 shrink-0"
                    aria-label="5 out of 5 stars"
                  >
                    {[...Array(5)].map((_, starIndex) => (
                      <svg
                        key={starIndex}
                        className="h-4 w-4 text-amber-400"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26Z" />
                      </svg>
                    ))}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
