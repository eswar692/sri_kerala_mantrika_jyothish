"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { phone_number, whatsapp_number } from "./secrete";

const cards = [
  {
    title: "Relationship Consultation",
    desc: "Professional guidance to help you navigate relationship challenges with clarity, understanding, and practical advice for better communication.",
    img: "https://i.pinimg.com/736x/69/fa/7c/69fa7c6dc0d031b67e6ff7a145182403.jpg ",
    tag: "Personal",
  },
  {
    title: "Personal Guidance Session",
    desc: "Confidential one-on-one consultation focused on life decisions, career direction, and personal growth through structured advisory support.",
    img: "https://i.pinimg.com/736x/7e/e9/25/7ee925c4be01fc2f5412181a20d14fcf.jpg",
    tag: "Advisory",
  },
  {
    title: "Business Consultation",
    desc: "Advisory sessions designed to discuss planning, decision-making strategies, and structured approaches to professional development.",
    img: "https://i.pinimg.com/736x/a7/a7/4d/a7a74dcdd6d77daa52907dda11614945.jpg",
    tag: "Business",
  },
  {
    title: "Marriage Consultation",
    desc: "Supportive consultation focused on communication, understanding perspectives, and improving relationship harmony.",
    img: "https://i.pinimg.com/1200x/db/47/b3/db47b3ea5a1145cc75c30516b4feae3b.jpg",
    tag: "Personal",
  },
  {
    title: "Career Guidance",
    desc: "Structured advisory sessions to help you evaluate opportunities, clarify goals, and make informed career decisions.",
    img: "https://i.pinimg.com/736x/e0/6c/63/e06c63272f30ad909defd73ee187ff34.jpg",
    tag: "Career",
  },
];

const CardCarousel = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", skipSnaps: false },
    [Autoplay({ delay: 4000, stopOnInteraction: false })],
  );

  return (
    <section className="relative w-full max-w-7xl mx-auto py-20 px-4 overflow-hidden bg-stone-950">
      {/* Section header */}
      <div className="flex flex-col items-start px-2 mb-14">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-px bg-amber-400" />
          <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            What We Offer
          </p>
        </div>
        <h2
          className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-none"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Our Services
        </h2>
        <div className="w-12 h-1 bg-amber-400 rounded-full mt-4" />
      </div>

      {/* Carousel */}
      <div className="overflow-visible" ref={emblaRef}>
        <div className="flex gap-5">
          {cards.map((card, i) => (
            <div
              key={i}
              className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.333%] min-w-0"
            >
              <div
                className="
                  group relative flex flex-col
                  bg-stone-900 border border-stone-800
                  hover:border-amber-400/40
                  rounded-sm overflow-hidden
                  transition-all duration-500
                "
              >
                {/* Image area */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-stone-950/50 group-hover:bg-stone-950/30 transition-colors duration-500" />

                  {/* Tag badge */}
                  <span
                    className="
                      absolute top-4 left-4
                      bg-amber-400 text-stone-950
                      text-[9px] font-black tracking-[0.2em] uppercase
                      px-2.5 py-1 rounded-sm
                    "
                  >
                    {card.tag}
                  </span>

                  {/* Bottom amber line reveal on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-6">
                  <h3
                    className="text-base font-bold text-white uppercase tracking-wider mb-3 leading-tight"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed font-light flex-1 mb-6">
                    {card.desc}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-2 pt-4 border-t border-stone-800">
                    <a
                      href={`tel:${phone_number}`}
                      className="
                        flex items-center gap-1.5
                        bg-amber-400 hover:bg-amber-300
                        text-stone-950 font-black
                        text-[10px] tracking-[0.15em] uppercase
                        px-4 py-2.5 rounded-sm
                        transition-colors duration-200 flex-1 justify-center
                      "
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.65 3.38 2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      Call
                    </a>
                    <a
                      href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex items-center gap-1.5
                        border border-stone-700 hover:border-amber-400/50
                        text-stone-400 hover:text-amber-400
                        font-bold
                        text-[10px] tracking-[0.15em] uppercase
                        px-4 py-2.5 rounded-sm
                        transition-all duration-200 flex-1 justify-center
                      "
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative corner brackets */}
      <div className="absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-amber-400/40 hidden md:block" />
      <div className="absolute top-6 right-6 w-6 h-6 border-t-2 border-r-2 border-amber-400/40 hidden md:block" />
    </section>
  );
};

export default CardCarousel;
