import {
  person_name,
  company_name,
  phone_number,
  whatsapp_number,
} from "../Genaral/secrete";

const pillars = [
  {
    num: "01",
    title: "Confidential",
    desc: "Every session is handled with full privacy and discretion.",
  },
  {
    num: "02",
    title: "Professional",
    desc: "Structured, advisory-led sessions with a clear framework.",
  },
  {
    num: "03",
    title: "Client-Focused",
    desc: "Guidance tailored to each individual's unique circumstances.",
  },
  {
    num: "04",
    title: "Flexible Access",
    desc: "Sessions available in person or via remote consultation.",
  },
];

const PhoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.65 3.38 2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

export default function About() {
  return (
    <div className="w-full bg-stone-950 py-24 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-5 h-px bg-amber-400" />
            <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase font-medium">
              Who We Are
            </p>
          </div>
          <h2
            className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight leading-none mb-4"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            About Us
          </h2>
          <div className="w-12 h-1 bg-amber-400 rounded-full" />
        </div>

        {/* Main two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-5">
          {/* Left — Image + name card */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Portrait card */}
            <div className="relative bg-stone-900 border border-stone-800 rounded-sm overflow-hidden">
              <img
                src="https://i.pinimg.com/736x/80/83/0b/80830b2e4eb5bdf0e504339397ca3f61.jpg"
                alt={person_name}
                className="w-full h-72 object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
              {/* Amber corner bracket */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-amber-400/70" />

              {/* Name overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-950 to-transparent p-5 pt-10">
                <p
                  className="text-white font-black text-base uppercase tracking-wider leading-none"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {person_name}
                </p>
                <p className="text-amber-400/70 text-[9px] tracking-[0.25em] uppercase font-medium mt-1">
                  Lead Consultant
                </p>
              </div>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "500+", label: "Sessions Conducted" },
                { value: "100%", label: "Confidential" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-stone-900 border border-stone-800 rounded-sm p-5 text-center"
                >
                  <p
                    className="text-amber-400 text-2xl font-black leading-none mb-1"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-stone-600 text-[9px] tracking-[0.2em] uppercase font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col gap-2">
              <a
                href={`tel:${phone_number}`}
                className="flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-[10px] tracking-[0.15em] uppercase py-3 rounded-sm transition-colors duration-200 no-underline"
              >
                <PhoneIcon /> Call Now
              </a>
              <a
                href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-stone-700 hover:border-amber-400/50 text-stone-400 hover:text-amber-400 font-bold text-[10px] tracking-[0.15em] uppercase py-3 rounded-sm transition-all duration-200 no-underline"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
          </div>

          {/* Right — Bio text */}
          <div className="lg:col-span-3 bg-stone-900 border border-stone-800 rounded-sm p-8 flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-4 h-px bg-amber-400" />
              <p className="text-amber-400/70 text-[9px] tracking-[0.3em] uppercase font-medium">
                Our Story
              </p>
            </div>

            <div className="flex flex-col gap-6 flex-1">
              <p className="text-stone-400 text-base leading-relaxed font-light">
                <span className="text-amber-400 font-semibold">
                  {person_name}
                </span>{" "}
                is a professional consultant associated with{" "}
                <span className="text-stone-200 font-medium">
                  {company_name}
                </span>
                . With years of experience in advisory and discussion-based
                sessions, he provides structured consultation focused on
                clarity, reflection, and informed decision-making.
              </p>

              <div className="w-full h-px bg-stone-800" />

              <p className="text-stone-400 text-base leading-relaxed font-light">
                Services are designed to offer thoughtful perspectives on
                personal, relationship, career, and family matters through
                confidential discussions. Sessions may be conducted in person or
                through remote consultation channels.
              </p>

              <div className="w-full h-px bg-stone-800" />

              <p className="text-stone-400 text-base leading-relaxed font-light">
                Known for a professional and client-focused approach,{" "}
                <span className="text-amber-400 font-semibold">
                  {person_name}
                </span>{" "}
                emphasizes respectful communication and practical guidance
                tailored to each individual's circumstances. Our goal is to
                provide supportive consultation in a responsible, professional
                environment.
              </p>
            </div>

            {/* Trust tagline */}
            <div className="mt-8 pt-5 border-t border-stone-800 flex items-center gap-3">
              <span className="w-3 h-px bg-amber-400" />
              <p className="text-amber-400/50 text-[9px] tracking-[0.3em] uppercase font-medium">
                Confidential · Professional · Client-Focused
              </p>
            </div>
          </div>
        </div>

        {/* Pillars strip */}
        <div className="bg-stone-900 border border-stone-800 rounded-sm p-8">
          <div className="flex items-center gap-2 mb-8">
            <span className="w-4 h-px bg-amber-400" />
            <p className="text-amber-400/70 text-[9px] tracking-[0.3em] uppercase font-medium">
              Our Approach
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => (
              <div key={i} className="flex flex-col gap-3">
                <span
                  className="text-amber-400 text-2xl font-black leading-none"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {pillar.num}
                </span>
                <div className="w-6 h-px bg-amber-400/40" />
                <h4
                  className="text-white text-sm font-black uppercase tracking-wider"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {pillar.title}
                </h4>
                <p className="text-stone-500 text-xs leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
