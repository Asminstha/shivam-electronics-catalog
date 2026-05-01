import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQs = [
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept WhatsApp orders and direct bank transfers. Once you place an order via WhatsApp, we\'ll provide bank details for payment.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Delivery typically takes 2-5 business days depending on your location in Nepal. We offer free delivery for orders above NPR 2000.',
  },
  {
    question: 'Do you offer returns or exchanges?',
    answer: 'Yes, we offer 7 days money-back guarantee on defective products. The product must be in original condition.',
  },
  {
    question: 'Is the website secure?',
    answer: 'Yes, our website is secured with SSL encryption. We also work directly via WhatsApp to ensure your security.',
  },
  {
    question: 'Can I track my order?',
    answer: 'Yes, once you place an order, we\'ll send you tracking details via WhatsApp.',
  },
  {
    question: 'What if I have a problem with my product?',
    answer: 'Contact us immediately via WhatsApp or phone. Our support team will resolve it within 24 hours.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <Helmet>
        <title>FAQ - Shivam Electronics</title>
        <meta name="description" content="Frequently asked questions about Shivam Electronics." />
      </Helmet>

      <main className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-950 py-20">
          <div className="container-custom text-center">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Find answers to common questions about our products and services
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="section">
          <div className="container-custom max-w-3xl">
            <div className="space-y-4">
              {FAQs.map((faq, index) => (
                <div key={index} className="card p-0 overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white text-left">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      size={24}
                      className={`text-blue-600 dark:text-blue-400 flex-shrink-0 transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openIndex === index && (
                    <div className="px-6 pb-6 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="section bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-950">
          <div className="container-custom text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Still have questions?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Contact us via WhatsApp or phone. We're here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">Contact via WhatsApp</button>
              <button className="btn-secondary">Call Us</button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}