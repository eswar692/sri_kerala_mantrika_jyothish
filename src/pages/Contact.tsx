import Form from "../Genaral/Form";
import {
  phone_number,
  whatsapp_number,
  company_name,
} from "../Genaral/secrete";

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

const MapIcon = () => (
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
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const steps = [
  {
    num: "01",
    title: "Reach Out",
    desc: "Contact us via phone or WhatsApp to express your interest.",
  },
  {
    num: "02",
    title: "Schedule",
    desc: "We'll confirm a suitable time for your consultation session.",
  },
  {
    num: "03",
    title: "Consult",
    desc: "Attend a confidential, structured discussion at your convenience.",
  },
  {
    num: "04",
    title: "Guidance",
    desc: "Receive clear, professional advisory tailored to your situation.",
  },
];

export default function Contact() {
  return (
    <div className="w-full bg-stone-950 min-h-screen py-24 px-4 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-px bg-amber-400" />
          <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            Get In Touch
          </p>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2
              className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight leading-none mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Contact {company_name}
            </h2>
            <div className="w-12 h-1 bg-amber-400 rounded-full" />
          </div>
          <p className="text-stone-500 text-sm leading-relaxed font-light max-w-sm md:text-right">
            Reach out via WhatsApp or phone, or fill out the form below to book
            a professional consultation session.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        {/* Contact Info Panel */}
        <div className="bg-stone-900 border border-stone-800 rounded-sm p-8 flex flex-col">
          {/* Label */}
          <div className="flex items-center gap-2 mb-6">
            <span className="w-4 h-px bg-amber-400" />
            <p className="text-amber-400/70 text-[9px] tracking-[0.3em] uppercase font-medium">
              Contact Details
            </p>
          </div>

          <h3
            className="text-xl font-black text-white uppercase tracking-wider mb-2 leading-tight"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Get in Touch
          </h3>
          <div className="w-8 h-1 bg-amber-400 rounded-full mb-5" />

          <p className="text-stone-500 text-sm leading-relaxed font-light mb-8">
            Consultation sessions are available for discussions related to
            relationships, career planning, family matters, and personal
            decision-making.
          </p>

          {/* Contact items */}
          <div className="flex flex-col gap-4 mb-8">
            {[
              {
                icon: <PhoneIcon />,
                label: "Phone",
                value: phone_number,
                href: `tel:${phone_number}`,
              },
              {
                icon: <WhatsAppIcon />,
                label: "WhatsApp",
                value: whatsapp_number,
                href: `https://wa.me/${whatsapp_number}`,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "WhatsApp" ? "_blank" : undefined}
                rel={
                  item.label === "WhatsApp" ? "noopener noreferrer" : undefined
                }
                className="flex items-center gap-4 p-4 border border-stone-800 hover:border-amber-400/40 rounded-sm group transition-all duration-200 no-underline"
              >
                <div className="w-9 h-9 border border-stone-700 group-hover:border-amber-400/50 rounded-sm flex items-center justify-center flex-shrink-0 text-amber-400/70 group-hover:text-amber-400 transition-colors duration-200">
                  {item.icon}
                </div>
                <div>
                  <p className="text-stone-600 text-[9px] tracking-[0.2em] uppercase font-medium mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-stone-200 text-sm font-medium group-hover:text-amber-400 transition-colors duration-200">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Address */}
            <div className="flex items-start gap-4 p-4 border border-stone-800 rounded-sm">
              <div className="w-9 h-9 border border-stone-700 rounded-sm flex items-center justify-center flex-shrink-0 text-amber-400/70 mt-0.5">
                <MapIcon />
              </div>
              <div>
                <p className="text-stone-600 text-[9px] tracking-[0.2em] uppercase font-medium mb-1">
                  Address
                </p>
                <p className="text-stone-400 text-sm font-light leading-relaxed">
                  No. 34, 7th Cross, Vijay Nagar
                  <br />
                  Bilekahalli, Bengaluru – 560076
                  <br />
                  Karnataka, India
                </p>
              </div>
            </div>
          </div>

          {/* Trust tagline */}
          <div className="mt-auto pt-5 border-t border-stone-800 flex items-center gap-3">
            <span className="w-3 h-px bg-amber-400" />
            <p className="text-amber-400/50 text-[9px] tracking-[0.3em] uppercase font-medium">
              Confidential · Professional · Client-Focused
            </p>
          </div>
        </div>

        {/* Form Panel */}
        <div className="bg-stone-900 border border-stone-800 rounded-sm p-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-4 h-px bg-amber-400" />
            <p className="text-amber-400/70 text-[9px] tracking-[0.3em] uppercase font-medium">
              Enquiry Form
            </p>
          </div>
          <h3
            className="text-xl font-black text-white uppercase tracking-wider mb-2 leading-tight"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Book a Consultation
          </h3>
          <div className="w-8 h-1 bg-amber-400 rounded-full mb-8" />
          <Form />
        </div>
      </div>

      {/* How We Work — 4 step strip */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-stone-900 border border-stone-800 rounded-sm p-8">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-4 h-px bg-amber-400" />
            <p className="text-amber-400/70 text-[9px] tracking-[0.3em] uppercase font-medium">
              How We Work
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {/* Connector line — desktop only */}
                {i < steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-4 left-full w-5 h-px bg-stone-700 z-10"
                    style={{ transform: "translateX(-50%)" }}
                  />
                )}
                <div className="flex flex-col gap-3">
                  <span
                    className="text-amber-400 text-2xl font-black leading-none"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {step.num}
                  </span>
                  <div className="w-6 h-px bg-amber-400/40" />
                  <h4
                    className="text-white text-sm font-black uppercase tracking-wider"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {step.title}
                  </h4>
                  <p className="text-stone-500 text-xs leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-stone-800 flex items-center gap-3">
            <span className="w-3 h-px bg-amber-400" />
            <p className="text-amber-400/50 text-[9px] tracking-[0.3em] uppercase font-medium">
              Confidential · Professional · Client-Focused
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
