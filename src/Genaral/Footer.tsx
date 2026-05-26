import {
  company_name,
  person_name,
  phone_number,
  website_url,
  whatsapp_number,
} from "./secrete";

const services = [
  "Relationship Consultation",
  "Marriage Consultation",
  "Career Guidance",
  "Business Advisory",
  "Personal Consultation",
];

const whyChoose = [
  "Confidential Discussions",
  "Professional Approach",
  "Client-Focused Sessions",
  "Online & Offline Consultation",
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

const MapIcon = () => (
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
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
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

/* ── Footer ── */

export default function Footer() {
  return (
    <footer className="w-full bg-stone-950 overflow-hidden">
      {/* Amber top accent */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-stone-900">
          {/* Col 1 — Brand */}
          <div className="py-10 pr-0 md:pr-8 border-b md:border-b-0 md:border-r border-stone-900">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-4 h-px bg-amber-400" />
              <p className="text-amber-400/70 text-[9px] tracking-[0.3em] uppercase font-medium">
                Advisory & Consultation
              </p>
            </div>

            <h2
              className="text-white text-xl font-black uppercase tracking-widest leading-tight mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              {company_name}
            </h2>

            <div className="w-8 h-px bg-amber-400 mb-4" />

            <p className="text-stone-500 text-sm leading-relaxed font-light max-w-[220px]">
              Structured sessions with{" "}
              <span className="text-amber-400/80 font-medium">
                {person_name}
              </span>{" "}
              — helping individuals navigate relationships, careers, and life
              decisions with clarity.
            </p>

            {/* CTA quick buttons */}
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={`tel:${phone_number}`}
                className="
                  flex items-center gap-2
                  bg-amber-400 hover:bg-amber-300
                  text-stone-950 font-black
                  text-[9px] tracking-[0.2em] uppercase
                  px-4 py-2.5 rounded-sm
                  transition-colors duration-200
                  no-underline w-fit
                "
              >
                <PhoneIcon />
                Call Now
              </a>
              <a
                href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center gap-2
                  border border-stone-800 hover:border-amber-400/40
                  text-stone-500 hover:text-amber-400
                  font-bold text-[9px] tracking-[0.2em] uppercase
                  px-4 py-2.5 rounded-sm
                  transition-all duration-200
                  no-underline w-fit
                "
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Col 2 — Contact */}
          <div className="py-10 px-0 md:px-8 border-b md:border-b-0 md:border-r border-stone-900">
            <ColLabel>Contact</ColLabel>

            <ContactItem icon={<PhoneIcon />}>
              <a
                href={`tel:${phone_number}`}
                className="text-stone-300 text-sm no-underline hover:text-amber-400 transition-colors duration-200 block"
              >
                {phone_number}
              </a>
              <span className="text-stone-600 text-xs">
                Mon – Sat, 9am – 7pm
              </span>
            </ContactItem>

            <ContactItem icon={<WhatsAppIcon />}>
              <a
                href={`https://wa.me/${whatsapp_number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-300 text-sm no-underline hover:text-amber-400 transition-colors duration-200 block"
              >
                {whatsapp_number}
              </a>
              <span className="text-stone-600 text-xs">WhatsApp available</span>
            </ContactItem>

            <ContactItem icon={<MapIcon />}>
              <span className="text-stone-500 text-xs leading-relaxed">
                Karnataka, India
              </span>
            </ContactItem>
          </div>

          {/* Col 3 — Services */}
          <div className="py-10 px-0 md:px-8 border-b lg:border-b-0 lg:border-r border-stone-900">
            <ColLabel>Services</ColLabel>
            <LinkList items={services} />
          </div>

          {/* Col 4 — Why Choose + Legal */}
          <div className="py-10 pl-0 lg:pl-8">
            <ColLabel>Why Choose Us</ColLabel>
            <LinkList items={whyChoose} />

            <div className="mt-8 pt-6 border-t border-stone-900">
              <ColLabel>Legal</ColLabel>
              <LinkList
                items={[
                  { label: "Privacy Policy", href: "/privacy-policy" },
                  { label: "Terms & Conditions", href: "/terms" },
                ]}
              />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-4">
          <p className="text-stone-700 text-[11px] tracking-wide">
            © {new Date().getFullYear()}{" "}
            <a
              href={website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400/50 hover:text-amber-400 transition-colors duration-200 no-underline"
            >
              {company_name}
            </a>{" "}
            — All Rights Reserved
          </p>
          <div className="flex items-center gap-5">
            {[
              { label: "Privacy", href: "/privacy-policy" },
              { label: "Terms", href: "/terms" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-stone-700 hover:text-amber-400 text-[10px] tracking-[0.18em] uppercase no-underline transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── Sub-components ── */

function ColLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-5 pb-3 border-b border-stone-900">
      <span className="w-3 h-px bg-amber-400" />
      <p className="text-amber-400/60 text-[9px] tracking-[0.28em] uppercase font-medium m-0">
        {children}
      </p>
    </div>
  );
}

function ContactItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <div className="w-7 h-7 border border-stone-800 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5 text-amber-400/70">
        {icon}
      </div>
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  );
}

function LinkList({
  items,
}: {
  items: (string | { label: string; href: string })[];
}) {
  return (
    <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
      {items.map((item, i) => {
        const label = typeof item === "string" ? item : item.label;
        const href = typeof item === "object" ? item.href : "#";
        return (
          <li key={i}>
            <a
              href={href}
              className="
                flex items-center gap-2.5
                text-stone-500 hover:text-amber-400
                text-[12.5px] font-light no-underline
                transition-colors duration-200
                group
              "
            >
              <span className="w-1 h-1 rounded-full bg-stone-700 group-hover:bg-amber-400 transition-colors duration-200 flex-shrink-0" />
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
