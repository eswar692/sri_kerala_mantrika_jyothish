import { phone_number, whatsapp_number, company_name } from "./secrete";

const ImageView = () => {
  return (
    <div className="relative w-full h-[520px] overflow-hidden font-sans">
      {/* Background Image */}
      <img
        src="https://i.pinimg.com/1200x/a7/00/1e/a7001e20fbd83ebed5cbff107bb044d4.jpg"
        alt="Guidance and Consultation Banner"
        className="w-full h-full object-cover scale-110 hover:scale-105 transition-transform duration-[3000ms] ease-out"
      />

      {/* Multi-layer overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-950/80 via-stone-900/65 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-stone-950/20" />

      {/* Decorative vertical accent line */}
      <div className="absolute left-10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-400/50 to-transparent hidden md:block" />

      {/* Top-left corner bracket */}
      <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-amber-400/70 hidden md:block" />
      {/* Bottom-right corner bracket */}
      <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-amber-400/70 hidden md:block" />

      {/* Main content — left-aligned layout */}
      <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 z-10 max-w-2xl">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-5">
          <span className="w-5 h-px bg-amber-400" />
          <p className="text-amber-400 text-[10px] md:text-xs font-medium tracking-[0.35em] uppercase">
            Trusted Guidance Services
          </p>
        </div>

        {/* Headline */}
        <h1
          className="text-4xl md:text-6xl font-black text-white leading-none tracking-tight uppercase mb-2"
          style={{ fontFamily: "'Georgia', serif", letterSpacing: "-0.01em" }}
        >
          {company_name}
        </h1>

        {/* Amber underline accent */}
        <div className="w-16 h-1 bg-amber-400 mt-3 mb-6 rounded-full" />

        {/* Body text */}
        <p className="text-stone-300 text-sm md:text-base leading-relaxed max-w-sm font-light mb-10">
          Professional personal consultation and supportive guidance — helping
          you make informed decisions with clarity and confidence.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3">
          {/* Call Button — solid amber */}
          <a
            href={`tel:${phone_number}`}
            className="
              group flex items-center gap-2.5
              bg-amber-400 hover:bg-amber-300
              text-stone-950 font-bold
              text-xs tracking-[0.15em] uppercase
              px-6 py-3.5 rounded-sm
              transition-colors duration-200
              shadow-lg shadow-amber-900/30
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.65 3.38 2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Contact Us
          </a>

          {/* WhatsApp Button — outlined */}
          <a
            href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group flex items-center gap-2.5
              border-2 border-white/30 hover:border-white/60
              text-white/80 hover:text-white
              font-semibold
              text-xs tracking-[0.15em] uppercase
              px-6 py-3.5 rounded-sm
              transition-all duration-200
              backdrop-blur-sm
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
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

      {/* Bottom strip: subtle info bar */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-amber-400/10 backdrop-blur-sm border-t border-amber-400/20 flex items-center px-8 md:px-16 gap-2 z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
        <p className="text-amber-300/70 text-[10px] tracking-widest uppercase font-medium">
          Available for consultations
        </p>
      </div>
    </div>
  );
};

export default ImageView;
