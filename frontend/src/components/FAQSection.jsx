import React from 'react';
import { Badge } from './ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { faqs } from '../data/mock';

export const FAQSection = () => {
  return (
    <section id="faq" className="py-20 md:py-32 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 mb-4">
            FAQ
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Got Questions? We've Got Answers
          </h2>
          <p className="text-xl text-gray-400">
            Everything you need to know about DriveM8 units.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden px-6 hover:border-cyan-500/30 transition-all duration-300"
            >
              <AccordionTrigger className="text-left text-white font-semibold text-lg hover:text-cyan-400 transition-colors py-6 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-300 leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="mt-12 text-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700/50">
          <p className="text-gray-300 text-lg mb-4">
            Still have questions? We're here to help!
          </p>
          <a
            href="mailto:support@drivem8.net"
            className="inline-block text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
          >
            Contact Support →
          </a>
        </div>
      </div>
    </section>
  );
};
