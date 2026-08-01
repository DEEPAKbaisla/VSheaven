import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { HelpCircle } from "lucide-react";

const Faq = () => {
  const faqItems = [
    {
      question: "Who can book a room on VS Heaven?",
      answer:
        "Only guests who are 18 years or older can book a room. Valid government-approved photo ID is required at the time of check-in",
    },
    {
      question: "Can I book a room offline?",
      answer:
        "Yes. We also provide offline booking. You can visit the hotel directly or contact our support team for assistance with offline reservations.",
    },
    {
      question: "Is couple booking allowed?",
      answer:
        "Yes. Unmarried and married couples are allowed, provided both guests are 18+ and carry valid ID proof.",
    },
    {
      question: "How can I know if rooms are available?",
      answer:
        "Room availability is shown in real-time on our website. If a room is shown as available, you can book it instantly.",
    },
    {
      question: "What if the room becomes unavailable after booking?",
      answer:
        "Once your booking is confirmed, your room is reserved for you. In rare cases of unavailability, we will provide a refund or alternative option.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-background border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 bg-accent/3 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-6">
            <HelpCircle className="w-3 h-3 text-accent" />
            <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
              Guest Information
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-playfair text-white">
            Frequently Asked{" "}
            <span className="italic text-accent">Questions</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {faqItems.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="group border border-white/[0.06] rounded-sm px-6 bg-white/[0.015] data-[state=open]:border-accent/25 data-[state=open]:bg-accent/[0.015] transition-all duration-300 hover:border-white/[0.12]">
              <AccordionTrigger className="text-left text-white/85 font-light hover:text-accent hover:no-underline py-5 text-sm md:text-base transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-white/50 font-light leading-relaxed pb-5 text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default Faq;
