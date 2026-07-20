"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

const faqData = [
  {
    question: "What time is check-in and check-out?",
    answer: "Check-in is from 3:00 PM, and check-out is by 11:00 AM. If you need a late check-out, please contact our reception."
  },
  {
    question: "Do you offer airport transfers?",
    answer: "Yes, we provide luxury airport transfers upon request. Please arrange this with our concierge at least 24 hours prior to your arrival."
  },
  {
    question: "Is breakfast included in the stay?",
    answer: "Breakfast is included in select room rates. You can also choose to add our premium breakfast buffet to any reservation."
  },
  {
    question: "Is the hotel suitable for families or children?",
    answer: "Absolutely. We offer Family Suites and a variety of kid-friendly activities, as well as childcare services upon request."
  },
  {
    question: "Do you offer concierge or local experience services?",
    answer: "Our dedicated concierge team is available 24/7 to help you book local tours, restaurant reservations, and customized experiences."
  },
  {
    question: "What is your cancellation policy?",
    answer: "Cancellations made 48 hours before the check-in date are fully refundable. For more specific rates, please check your booking confirmation."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq section-padding" id="faq">
      <div className="container">
        <div className="faq-layout">
          <motion.div 
            className="faq-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2>GOT QUESTIONS?</h2>
            <p>Everything you need to know, plan, and prepare before you arrive at your doorstep</p>
          </motion.div>

          <div className="faq-content">
            {faqData.map((item, index) => (
              <motion.div 
                className={`faq-item ${openIndex === index ? 'open' : ''}`} 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <button 
                  className="faq-question" 
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={openIndex === index}
                >
                  {item.question}
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div 
                      className="faq-answer-wrapper"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="faq-answer">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
