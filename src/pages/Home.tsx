import {
  Briefcase,
  Heart,
  Phone,
  Scale,
  Users,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
// import Testimonials from "../Genaral/Testimonial";
import FAQ from "../Genaral/FAQ";
import CardCarousel from "../Genaral/CardsCarousel";
import {
  company_name,
  person_name,
  phone_number,
  whatsapp_number,
} from "../Genaral/secrete";
import ImageView from "../Genaral/VideoView";

const Home = () => {
  return (
    <div className="flex flex-col w-full h-full">
      <ImageView />
      <CardCarousel />
      <Problems />
      <AboutSection />
      <ConsultationServices />
      <ConsultationServicesModern />
      <AllServicesModern />
      <HomeLastDesign />
      {/* <Testimonials /> */}
      <FAQ />
    </div>
  );
};

export default Home;

const services = [
  {
    title: "Relationship Consultation",
    desc: "Expert guidance to help you understand, navigate, and strengthen your personal relationships through structured, confidential sessions.",
    img: "https://i.pinimg.com/736x/af/35/cb/af35cbd9e136aa68be427cf9b1b35010.jpg",
    tag: "Personal",
  },
  {
    title: "Marriage Consultation",
    desc: "Supportive advisory sessions focused on rebuilding trust, improving communication, and creating lasting harmony between partners.",
    img: "https://i.pinimg.com/736x/f5/52/6d/f5526d5d3a2bf351ae0121586c78cce0.jpg",
    tag: "Family",
  },
  {
    title: "Education Guidance",
    desc: "Structured consultation to clarify academic goals, build focus strategies, and make confident decisions about your educational path.",
    img: "https://i.pinimg.com/1200x/84/80/b9/8480b9ae96a37d0b8a7aa259a7d87fb9.jpg",
    tag: "Academic",
  },
];

const Problems = () => {
  return (
    <section className="w-full bg-stone-950 py-20 px-4">
      {/* Section Header */}
      <div className="max-w-6xl mx-auto mb-14">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-px bg-amber-400" />
          <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            Areas We Cover
          </p>
        </div>
        <h2
          className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-none mb-4"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          We Help With
        </h2>
        <div className="w-12 h-1 bg-amber-400 rounded-full" />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
        {services.map((item, index) => (
          <div
            key={index}
            className="
              group relative flex flex-col
              bg-stone-900 border border-stone-800
              hover:border-amber-400/40
              rounded-sm overflow-hidden
              transition-all duration-500
            "
          >
            {/* Image */}
            <div className="relative h-52 overflow-hidden">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-stone-950/40 group-hover:bg-stone-950/20 transition-colors duration-500" />

              {/* Tag */}
              <span className="absolute top-4 left-4 bg-amber-400 text-stone-950 text-[9px] font-black tracking-[0.2em] uppercase px-2.5 py-1 rounded-sm">
                {item.tag}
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
                {item.title}
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-light flex-1 mb-6">
                {item.desc}
              </p>

              {/* CTA */}
              <div className="pt-4 border-t border-stone-800">
                <a
                  href={`https://wa.me/${whatsapp_number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center justify-center gap-2
                    border border-stone-700 hover:border-amber-400/50
                    text-stone-400 hover:text-amber-400
                    font-bold text-[10px] tracking-[0.15em] uppercase
                    px-4 py-2.5 rounded-sm w-full
                    transition-all duration-200
                  "
                >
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
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ================= ABOUT SECTION ================= */
const AboutSection = () => {
  return (
    <section className="relative w-full bg-stone-950 py-20 px-6 overflow-hidden">
      {/* Decorative corner brackets */}
      <div className="absolute top-8 left-8 w-8 h-8 border-t-2 border-l-2 border-amber-400/40 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-8 h-8 border-b-2 border-r-2 border-amber-400/40 hidden md:block" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: Image */}
        <div className="relative flex justify-center order-2 md:order-1">
          {/* Amber vertical accent */}
          <div className="absolute left-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-amber-400/50 to-transparent hidden md:block" />

          <div className="relative w-full max-w-md ml-0 md:ml-8">
            <img
              src="https://i.pinimg.com/736x/00/a3/73/00a373f84f5bb7778ab002feff728718.jpg"
              alt="Consultation Services"
              className="
                w-full h-[420px] object-cover rounded-sm
                border border-stone-800
                group-hover:border-amber-400/40
                shadow-2xl shadow-black/60
                hover:scale-[1.02] transition-transform duration-700 ease-out
              "
            />

            {/* Floating stat card */}
            <div
              className="
                absolute -bottom-5 -right-5 md:-right-8
                bg-stone-900 border border-stone-800
                rounded-sm px-5 py-4 shadow-xl
              "
            >
              <p
                className="text-amber-400 text-2xl font-black leading-none"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                100%
              </p>
              <p className="text-stone-400 text-[10px] tracking-[0.2em] uppercase font-medium mt-1">
                Confidential
              </p>
            </div>

            {/* Amber corner accent on image */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-amber-400/70" />
          </div>
        </div>

        {/* Right: Content */}
        <div className="space-y-6 order-1 md:order-2">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="w-5 h-px bg-amber-400" />
            <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase font-medium">
              About Our Services
            </p>
          </div>

          {/* Headline */}
          <h2
            className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-none"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {company_name}
          </h2>

          {/* Amber underline */}
          <div className="w-12 h-1 bg-amber-400 rounded-full" />

          {/* Body copy */}
          <p className="text-stone-400 leading-relaxed text-base font-light">
            <span className="text-amber-400 font-semibold">{company_name}</span>{" "}
            offers professional consultation and advisory services designed to
            support individuals in making informed life decisions with clarity
            and confidence.
          </p>

          <p className="text-stone-400 leading-relaxed text-base font-light">
            Our approach is built on structured discussion, thoughtful
            perspective, and practical guidance tailored to each client's unique
            situation — always conducted with full professionalism,
            confidentiality, and respect.
          </p>

          {/* Trust pillars */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {["Private", "Professional", "Proven"].map((label) => (
              <div
                key={label}
                className="border border-stone-800 rounded-sm px-3 py-3 text-center"
              >
                <div className="w-4 h-px bg-amber-400 mx-auto mb-2" />
                <p className="text-stone-300 text-[10px] tracking-[0.2em] uppercase font-semibold">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`tel:${phone_number}`}
              className="
                flex items-center gap-2
                bg-amber-400 hover:bg-amber-300
                text-stone-950 font-black
                text-[10px] tracking-[0.15em] uppercase
                px-6 py-3.5 rounded-sm
                transition-colors duration-200
                shadow-lg shadow-amber-900/30
              "
            >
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
              Contact Us
            </a>
            <a
              href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center gap-2
                border-2 border-white/20 hover:border-white/50
                text-white/70 hover:text-white
                font-bold text-[10px] tracking-[0.15em] uppercase
                px-6 py-3.5 rounded-sm
                transition-all duration-200
              "
            >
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
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= CONSULTATION SERVICES ================= */

const ConsultationServices = () => {
  return (
    <section className="w-full bg-stone-950 py-20 px-4 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-14">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-px bg-amber-400" />
          <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            What We Offer
          </p>
        </div>
        <h2
          className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-none mb-4"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Our Consultation Services
        </h2>
        <div className="w-12 h-1 bg-amber-400 rounded-full" />
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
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
            <div className="relative h-52 overflow-hidden">
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-stone-950/40 group-hover:bg-stone-950/20 transition-colors duration-500" />

              {/* Tag */}
              <span className="absolute top-4 left-4 bg-amber-400 text-stone-950 text-[9px] font-black tracking-[0.2em] uppercase px-2.5 py-1 rounded-sm">
                {service.tag}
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
                {service.title}
              </h3>
              <p className="text-stone-400 text-sm leading-relaxed font-light flex-1 mb-6">
                {service.desc}
              </p>

              {/* CTA */}
              <div className="pt-4 border-t border-stone-800">
                <a
                  href={`tel:${phone_number}`}
                  className="
                    flex items-center justify-center gap-2
                    bg-amber-400 hover:bg-amber-300
                    text-stone-950 font-black
                    text-[10px] tracking-[0.15em] uppercase
                    px-4 py-2.5 rounded-sm w-full
                    transition-colors duration-200
                    shadow-md shadow-amber-900/20
                  "
                >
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
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ================= CONSULTATION SERVICES MODERN ================= */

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

const ConsultationServicesModern = () => {
  return (
    <section className="w-full bg-stone-950 py-20 px-4 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-14">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-px bg-amber-400" />
          <p className="text-amber-400 text-[10px] tracking-[0.35em] uppercase font-medium">
            What We Offer
          </p>
        </div>
        <h2
          className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight leading-none mb-4"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Our Consultation Services
        </h2>
        <div className="w-12 h-1 bg-amber-400 rounded-full" />
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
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
            <div className="relative h-48 overflow-hidden">
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-stone-950/40 group-hover:bg-stone-950/20 transition-colors duration-500" />

              {/* Tag */}
              <span className="absolute top-4 left-4 bg-amber-400 text-stone-950 text-[9px] font-black tracking-[0.2em] uppercase px-2.5 py-1 rounded-sm">
                {service.tag}
              </span>

              {/* Amber reveal line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5">
              <h3
                className="text-sm font-bold text-white uppercase tracking-wider leading-tight mb-5 flex-1"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                {service.title}
              </h3>

              <div className="pt-4 border-t border-stone-800">
                <a
                  href={`tel:${phone_number}`}
                  className="
                    flex items-center justify-center gap-2
                    bg-amber-400 hover:bg-amber-300
                    text-stone-950 font-black
                    text-[10px] tracking-[0.15em] uppercase
                    px-4 py-2.5 rounded-sm w-full
                    transition-colors duration-200
                    shadow-md shadow-amber-900/20
                  "
                >
                  <PhoneIcon />
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ================= ALL SERVICES MODERN ================= */
const AllServicesModern = () => {
  const services = [
    {
      title: "Relationship Consultation",
      icon: Heart,
      desc: "Professional consultation focused on communication, understanding, and strengthening personal relationships.",
    },
    {
      title: "Legal Consultation Support",
      icon: Scale,
      desc: "Advisory sessions to discuss documentation, process awareness, and structured decision planning.",
    },
    {
      title: "Family Advisory",
      icon: Users,
      desc: "Confidential discussions aimed at improving dialogue and harmony within families.",
    },
    {
      title: "Business Consultation",
      icon: Briefcase,
      desc: "Strategic advisory sessions focused on planning, growth direction, and professional development.",
    },
    {
      title: "Personal Growth Guidance",
      icon: Users,
      desc: "Supportive sessions to help individuals reflect, plan, and make informed life decisions.",
    },
    {
      title: "Wellness & Lifestyle Consultation",
      icon: Sparkles,
      desc: "Structured conversations centered on balance, clarity, and thoughtful goal setting.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-center mb-3
            text-stone-100 tracking-widest uppercase"
        >
          Our Consultation Services
        </motion.h2>
        <div className="w-16 h-[1px] bg-amber-400-500 mx-auto mb-16"></div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, id) => (
            <motion.div
              key={id}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 180 }}
              className="relative rounded-2xl p-[1px] bg-amber-400 hover:bg-amber-400/80 transition-colors duration-300"
            >
              <div className="h-full rounded-2xl bg-stone-900 p-8 text-center shadow-xl">
                <div
                  className="mx-auto mb-6 w-16 h-16 rounded-full
                  flex items-center justify-center
                  bg-amber-900/50 border border-amber-700/50 shadow-lg shadow-amber-900/30"
                >
                  <service.icon className="w-8 h-8 text-amber-400" />
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-100 mb-3 tracking-widest uppercase">
                  {service.title}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed mb-6 font-light tracking-wide">
                  {service.desc}
                </p>
                <a href={`tel:${phone_number}`}>
                  <button
                    className="w-full py-3 rounded-full font-serif font-semibold text-stone-100 text-sm
                    bg-amber-400 hover:bg-amber-300
                    tracking-widest uppercase transition-colors duration-300 shadow-md shadow-emerald-900/40"
                  >
                    Contact Us
                  </button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ================= HOME LAST DESIGN ================= */
function HomeLastDesign() {
  return (
    <section className="mt-2 mb-2 relative bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950 py-20 px-6 overflow-hidden border-y border-emerald-800/30">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5"></div>
      <div className="absolute -inset-4 top-0 left-0 w-72 h-72 bg-emerald-900/15 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Left Side - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center relative"
        >
          <div className="absolute -inset-4 rounded-full bg-amber-400/50 blur-3xl"></div>
          <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-2 border-emerald-600/40">
            <img
              src="https://i.pinimg.com/1200x/3d/ef/55/3def558579612a517065a7c48310e918.jpg"
              alt={person_name}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
            />
          </div>
        </motion.div>

        {/* Right Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-center md:text-left"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-100 tracking-widest uppercase">
            <Sparkles className="inline w-7 h-7 text-amber-400 mr-2" />
            {person_name}
          </h2>

          <h3 className="text-lg md:text-xl font-serif font-medium text-amber-400 tracking-widest uppercase">
            Professional Consultation & Advisory Services
          </h3>

          <p className="text-stone-400 leading-relaxed text-base font-light tracking-wide">
            {person_name} offers structured consultation sessions focused on
            thoughtful discussion, clarity, and informed decision-making.
            Services are provided with professionalism, confidentiality, and
            respect for each individual's situation.
          </p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-3">
            <a
              href={`tel:${phone_number}`}
              className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-stone-100 px-6 py-3 rounded-full font-serif font-semibold tracking-widest uppercase text-sm shadow-lg shadow-amber-900/40 transition-colors duration-300"
            >
              <Phone size={18} /> Contact Us
            </a>
            <a
              href={`https://wa.me/${whatsapp_number}?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20consultation%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-amber-700/50 text-amber-400 px-6 py-3 rounded-full font-serif font-semibold tracking-widest uppercase text-sm hover:bg-amber-900/20 transition-colors duration-300"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>

          <p className="mt-5 text-amber-400 font-serif tracking-widest text-sm uppercase border-t border-amber-800/30 pt-4">
            Confidential · Professional · Client-Focused
          </p>
        </motion.div>
      </div>
    </section>
  );
}
