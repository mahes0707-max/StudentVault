import React, { useState } from "react";
import { Plus, HelpCircle } from "lucide-react";
import faqStudent from "../../assets/images/faq-student.png";

const faqs = [
  {
    question: "What is StudentVault?",
    answer:
      "StudentVault is an all-in-one academic platform where you can store notes, access resources, track placements, and build your resume in one place.",
  },
  {
    question: "Is StudentVault free to use?",
    answer:
      "Yes. StudentVault has a free forever plan that includes Smart Notes, Resources, and the Placement Tracker.",
  },
  {
    question: "How can I access the notes and resources?",
    answer:
      "Simply create an account and browse the Notes or Resources module — everything is organized by subject and semester.",
  },
  {
    question: "Does StudentVault help with placements?",
    answer:
      "Yes. The Placement Tracker keeps every application, interview round, and offer organized in one timeline.",
  },
  {
    question: "Can I create my resume on StudentVault?",
    answer:
      "Yes. The Resume Builder lets you create an ATS-friendly resume using templates made for campus placements.",
  },
  {
    question: "Is there a mobile app available?",
    answer:
      "StudentVault is fully responsive and works great in any mobile browser. A dedicated app is planned for a future release.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section id="faq" className="bg-[#1E1B4B] py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-center">
          {/* Left illustration */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-[2rem] bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(139,92,246,0.25),transparent_60%)]"
              />
              {/*
                Drop your generated "student thinking with a question mark"
                illustration at src/assets/illustrations/faq-student.png
              */}
              <img
                src={faqStudent}
                alt="Student sitting and thinking beside a large question mark"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right accordion */}
          <div>
            <div className="text-center lg:text-left mb-10">
              <span className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#8B5CF6]/15 mb-4">
                <HelpCircle className="w-6 h-6 text-[#8B5CF6]" />
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Frequently Asked{" "}
                <span className="text-[#8B5CF6]">Questions</span>
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map(({ question, answer }, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${index}`;
                const buttonId = `faq-button-${index}`;

                return (
                  <div
                    key={question}
                    className="bg-[#0F172A] border border-white/10 rounded-2xl overflow-hidden"
                  >
                    <h3>
                      <button
                        id={buttonId}
                        onClick={() => toggle(index)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="w-full flex items-center justify-between gap-4 text-left px-5 sm:px-6 py-4 sm:py-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-2xl"
                      >
                        <span className="text-sm sm:text-base font-medium text-white">
                          {question}
                        </span>
                        <span
                          className={`flex items-center justify-center shrink-0 w-7 h-7 rounded-full transition-all duration-300 ${
                            isOpen ? "bg-[#8B5CF6] rotate-45" : "bg-white/10"
                          }`}
                        >
                          <Plus className="w-4 h-4 text-white" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm text-[#94A3B8] leading-relaxed px-5 sm:px-6 pb-5 sm:pb-6">
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
