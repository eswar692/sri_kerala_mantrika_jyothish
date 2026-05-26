import { phone_number, whatsapp_number } from "../Genaral/secrete";

const services = [
  {
    name: "Relationship Consultation",
    desc: "Professional discussion sessions focused on improving communication and understanding in personal relationships.",
    img: "https://i.pinimg.com/1200x/3f/f5/89/3ff5895bca8970847577656ffe788eff.jpg",
    tag: "Personal",
  },
  {
    name: "Marriage Consultation",
    desc: "Confidential advisory sessions designed to support couples in constructive dialogue and mutual understanding.",
    img: "https://i.pinimg.com/736x/fa/ee/46/faee46287149c9a2470c20d26318fee1.jpg",
    tag: "Marriage",
  },
  {
    name: "Legal Consultation Support",
    desc: "Guidance-oriented sessions to discuss planning, documentation awareness, and structured decision-making.",
    img: "https://i.pinimg.com/1200x/fb/4e/36/fb4e36b171a92fb4d391f3bc6a90e8a5.jpg",
    tag: "Legal",
  },
  {
    name: "Financial Advisory Discussion",
    desc: "Consultation sessions focused on clarity in financial planning and thoughtful evaluation of options.",
    img: "https://i.pinimg.com/736x/53/3a/25/533a25d0fd940cc5fc8b5fdaf457b14a.jpg",
    tag: "Finance",
  },
  {
    name: "Education Guidance",
    desc: "Structured sessions for discussing academic direction, focus strategies, and personal development goals.",
    img: "https://i.pinimg.com/736x/7f/8a/60/7f8a6099a523cc79342eaee0a29e92f8.jpg",
    tag: "Academic",
  },
  {
    name: "Career Consultation",
    desc: "Advisory discussions to help evaluate opportunities and support informed professional decisions.",
    img: "https://i.pinimg.com/736x/2d/21/ff/2d21ff0997bd7bdfb46491c3d13798c3.jpg",
    tag: "Career",
  },
  {
    name: "Personal Advisory Session",
    desc: "Confidential consultation focused on reflection, planning, and responsible decision-making.",
    img: "https://i.pinimg.com/1200x/40/6d/94/406d941b9978384bd9008b1f81c613a3.jpg",
    tag: "Advisory",
  },
];

const PhoneIcon = () => (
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
);

const WhatsAppIcon = () => (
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
);

export default function Services() {
  return (
    <div className="w-full bg-stone-950 py-24 px-4 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-px bg-amber-400" />
          <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            What We Offer
          </p>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2
              className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight leading-none mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Our Consultation
              <br className="hidden md:block" /> Services
            </h2>
            <div className="w-12 h-1 bg-amber-400 rounded-full" />
          </div>
          <p className="text-stone-500 text-sm leading-relaxed font-light max-w-sm md:text-right">
            Professional consultation sessions designed to provide clarity,
            structured discussion, and thoughtful guidance.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="
              group flex flex-col
              bg-stone-900 border border-stone-800
              hover:border-amber-400/40
              rounded-sm overflow-hidden
              transition-all duration-500
            "
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={service.img}
                alt={service.name}
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-stone-950/40 group-hover:bg-stone-950/20 transition-colors duration-500" />

              {/* Tag */}
              <span className="absolute top-4 left-4 bg-amber-400 text-stone-950 text-[9px] font-black tracking-[0.2em] uppercase px-2.5 py-1 rounded-sm">
                {service.tag}
              </span>

              {/* Index number — top right */}
              <span className="absolute top-4 right-4 text-white/20 text-xs font-black tracking-widest">
                {String(idx + 1).padStart(2, "0")}
              </span>

              {/* Amber reveal line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-6">
              <h3
                className="text-base font-bold text-white uppercase tracking-wider mb-3 leading-tight"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {service.name}
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-light flex-1 mb-6">
                {service.desc}
              </p>

              {/* Buttons */}
              <div className="flex gap-2 pt-4 border-t border-stone-800">
                <a
                  href={`tel:${phone_number}`}
                  className="
                    flex-1 flex items-center justify-center gap-1.5
                    bg-amber-400 hover:bg-amber-300
                    text-stone-950 font-black
                    text-[9px] tracking-[0.15em] uppercase
                    py-2.5 rounded-sm
                    transition-colors duration-200
                    no-underline
                  "
                >
                  <PhoneIcon />
                  Contact
                </a>
                <a
                  href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20book%20a%20consultation%20session.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex-1 flex items-center justify-center gap-1.5
                    border border-stone-700 hover:border-amber-400/50
                    text-stone-400 hover:text-amber-400
                    font-bold text-[9px] tracking-[0.15em] uppercase
                    py-2.5 rounded-sm
                    transition-all duration-200
                    no-underline
                  "
                >
                  <WhatsAppIcon />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* Last card — CTA filler (for odd grid) */}
        <div className="hidden lg:flex flex-col items-start justify-between bg-amber-400 rounded-sm p-8 col-span-1 lg:col-span-1">
          <div>
            <div className="w-8 h-px bg-stone-950/40 mb-5" />
            <h3
              className="text-stone-950 text-xl font-black uppercase tracking-wider leading-tight mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Not Sure Where to Start?
            </h3>
            <p className="text-stone-800 text-sm leading-relaxed font-medium">
              Book a free 15-minute introductory call and we'll guide you to the
              right session.
            </p>
          </div>
          <a
            href={`tel:${phone_number}`}
            className="
              mt-8 flex items-center gap-2
              bg-stone-950 hover:bg-stone-800
              text-amber-400 font-black
              text-[10px] tracking-[0.2em] uppercase
              px-6 py-3 rounded-sm
              transition-colors duration-200
              no-underline
            "
          >
            <PhoneIcon />
            Book a Call
          </a>
        </div>
      </div>
    </div>
  );
}
