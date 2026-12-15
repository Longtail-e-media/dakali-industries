"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: AccordionItem[];
}

const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!items || items.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center text-gray-400 text-sm">
        No FAQ items found.
      </div>
    );
  }

  return (
    <ul className="border-t border-line lg:col-span-8">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <li key={index} className="border-b border-line">
            <button
              onClick={() => toggle(index)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-head font-semibold text-ink hover:text-blue"
              aria-expanded={isOpen}
            >
              {item.question}
              <ChevronDown className={`h-5 w-5 shrink-0 text-blue transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="pb-5 text-muted">{item.answer?.trim()}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default FaqAccordion;
