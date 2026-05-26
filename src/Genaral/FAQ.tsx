import { useState } from "react";
import { ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import { person_name, phone_number } from "./secrete";

const faqs = [
  {
    question: `Can We Meet ${person_name} For Consultation?`,
    answer: `Yes, personal consultation sessions are available by prior appointment. 📲 WhatsApp: ${phone_number}`,
  },
  {
    question: "Is Online Or Telephonic Consultation Available?",
    answer: `Yes, you can connect via phone or online session from anywhere. 📞 Phone: ${phone_number}`,
  },
  {
    question: "What Kind Of Services Are Available?",
    answer:
      "We provide professional consultation and advisory sessions related to relationships, career planning, family discussions, and personal decision-making.",
  },
  {
    question: "Do You Offer Any Learning Programs?",
    answer:
      "Yes, structured learning sessions are available for individuals interested in understanding consultation methodologies and foundational concepts.",
  },
  {
    question: "Are Sessions Confidential?",
    answer:
      "Yes, all discussions are handled with professionalism, discretion, and confidentiality.",
  },
  {
    question: "How Do I Book A Session?",
    answer:
      "You can book a consultation by contacting us via phone or WhatsApp for scheduling details.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 px-6 bg-gradient-to-br from-stone-950 via-neutral-900 to-stone-950 overflow-hidden border-t border-amber-800/30">
      {/* Background Glows */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-amber-900/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-stone-800/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-5xl mx-auto">
        {/* Heading */}
        <p className="text-center text-amber-400 font-serif text-xs tracking-[0.3em] uppercase mb-3">
          Have Questions?
        </p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center text-stone-100 tracking-widest uppercase">
          Frequently Asked Questions
        </h2>

        {/* Divider */}
        <div className="w-16 h-[1px] bg-amber-500 mx-auto my-5"></div>

        <p className="text-center text-stone-400 font-light tracking-wide text-base">
          Quick answers to help you understand our consultation services better.
        </p>

        {/* FAQ List */}
        <div className="mt-14 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-2xl bg-stone-900 border transition-all duration-300 overflow-hidden shadow-md shadow-black/20
                ${
                  openIndex === index
                    ? "border-amber-600/50 shadow-amber-900/20"
                    : "border-amber-800/30 hover:border-amber-700/50"
                }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-6 py-5 text-left"
              >
                <span
                  className={`font-serif text-base md:text-lg tracking-wide transition-colors duration-300
                    ${openIndex === index ? "text-amber-400" : "text-stone-100"}`}
                >
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-amber-400 flex-shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-stone-500 flex-shrink-0 ml-4" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index
                    ? "max-h-40 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                {/* Answer top border */}
                <div className="mx-6 h-[1px] bg-amber-400"></div>
                <div className="px-6 py-5 text-stone-400 leading-relaxed font-light tracking-wide text-sm">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-14 flex justify-center">
          <a
            href={`https://wa.me/${phone_number}?text=Hello,%20I%20would%20like%20to%20book%20a%20consultation%20session.`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              className="flex items-center gap-3 bg-amber-700 hover:bg-emerald-600
              text-stone-100 font-serif font-semibold text-sm
              tracking-widest uppercase py-4 px-8 rounded-full
              shadow-lg shadow-emerald-900/40 transition-colors duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Contact For Consultation
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
