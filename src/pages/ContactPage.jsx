import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_EMAIL, COMPANY_PHONE, COMPANY_LOCATION, WHATSAPP_NUMBER } from '../utils/constants';
import { openWhatsApp } from '../utils/helpers';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hi Shivam Electronics,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    openWhatsApp(message, WHATSAPP_NUMBER);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Shivam Electronics</title>
        <meta name="description" content="Get in touch with Shivam Electronics. We're here to help!" />
      </Helmet>

      <main className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-900 dark:to-gray-950 py-20">
          <div className="container-custom text-center">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              We'd love to hear from you. Contact us anytime!
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="section">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message..."
                      rows="5"
                      className="input-field resize-none"
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Send Message via WhatsApp
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="card">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail size={24} className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Email
                        </h3>
                        <a
                          href={`mailto:${COMPANY_EMAIL}`}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {COMPANY_EMAIL}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="card">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone size={24} className="text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Phone
                        </h3>
                        <a
                          href={`tel:${COMPANY_PHONE}`}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          {COMPANY_PHONE}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="card">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin size={24} className="text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          Address
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {COMPANY_LOCATION}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="card">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MessageSquare size={24} className="text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                          WhatsApp
                        </h3>
                        <button
                          onClick={() => openWhatsApp('Hi! I would like to contact you.', WHATSAPP_NUMBER)}
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          Chat with us
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}