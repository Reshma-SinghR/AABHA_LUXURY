import React, { useState } from 'react';
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ContactFormData } from '../types/jewellery';

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();

  useDocumentTitle(
    'Contact & Concierge | AABHA by Gayathri',
    'Connect with AABHA by Gayathri in Qatar for private jewellery consultations, bridal inquiries, and bespoke care.'
  );

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = formData.phone.replace(/[^\d+]/g, '');
    if (!phoneDigits || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid Qatar or international phone number.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief note (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      showToast('Please check the highlighted fields.', 'error');
      return;
    }

    setErrors({});
    setSubmitted(true);
    showToast('Your inquiry has been prepared for our Doha concierge team.', 'success');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="bg-[#FAF8F4]"
    >
      {/* Page Header */}
      <section className="py-16 bg-[#F0EBE2]/65 border-b border-[#D8C3A0]/40">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-3">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#B89A65]">
            Client Concierge · Qatar
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#25211E]">Get in Touch</h1>
          <p className="text-sm text-[#77716A] leading-relaxed">
            Whether you are exploring a bridal suite, requesting sizing guidance, or booking a
            private viewing in Doha, we are delighted to assist.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & WhatsApp */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="font-serif text-3xl text-[#25211E]">Doha Boutique Concierge</h2>
              <p className="text-sm text-[#77716A] leading-relaxed">
                Contact information below uses editable boutique placeholders until final verified
                salon details are confirmed.
              </p>
            </div>

            <div className="space-y-5 pt-2 border-t border-[#D8C3A0]/40 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#B89A65] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#25211E]">Business Location</p>
                  <p className="text-[#77716A]">
                    {SITE_CONFIG.contact.addressLine1}, {SITE_CONFIG.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#B89A65] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#25211E]">Telephone</p>
                  <p className="text-[#77716A]">{SITE_CONFIG.contact.phonePlaceholder}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#B89A65] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#25211E]">Email</p>
                  <p className="text-[#77716A]">{SITE_CONFIG.contact.emailPlaceholder}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#B89A65] shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-[#25211E]">Atelier Hours</p>
                  <p className="text-[#77716A]">{SITE_CONFIG.contact.hoursPlaceholder}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  'Hello AABHA by Gayathri, I would like to speak with your Qatar concierge.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-[#25211E] text-white text-xs tracking-[0.15em] uppercase flex items-center justify-center gap-2 hover:bg-[#B89A65] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Connect via WhatsApp</span>
              </a>

              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-white border border-[#D8C3A0] text-[#25211E] text-xs tracking-[0.15em] uppercase flex items-center justify-center gap-2 hover:border-[#25211E] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram · {SITE_CONFIG.contact.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#D8C3A0]/50 p-6 sm:p-10">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#25211E] mb-2">
              Send an Inquiry
            </h2>
            <p className="text-sm text-[#77716A] mb-8">
              Share the pieces or occasion you have in mind and our advisory team will respond
              promptly.
            </p>

            {submitted ? (
              <div className="p-8 bg-[#FAF8F4] border border-[#B89A65]/50 space-y-4">
                <h3 className="font-serif text-2xl text-[#25211E]">Thank You, {formData.name}</h3>
                <p className="text-sm text-[#77716A] leading-relaxed">
                  Your message has been validated and prepared in this frontend preview. Connect
                  our backend mail API or use the WhatsApp Concierge link to forward this inquiry
                  immediately.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello AABHA by Gayathri,\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nMessage: ${formData.message}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[#B89A65] text-white text-xs tracking-[0.14em] uppercase"
                  >
                    Send This Message via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', message: '' });
                    }}
                    className="px-6 py-3 border border-[#D8C3A0] text-xs tracking-[0.14em] uppercase text-[#25211E]"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs tracking-[0.12em] uppercase text-[#25211E] mb-1.5"
                  >
                    Customer Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full bg-[#FAF8F4] border border-[#D8C3A0]/70 px-4 py-3 text-sm text-[#25211E] focus:outline-none focus:border-[#B89A65]"
                  />
                  {errors.name && <p className="text-xs text-rose-700 mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs tracking-[0.12em] uppercase text-[#25211E] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full bg-[#FAF8F4] border border-[#D8C3A0]/70 px-4 py-3 text-sm text-[#25211E] focus:outline-none focus:border-[#B89A65]"
                    />
                    {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs tracking-[0.12em] uppercase text-[#25211E] mb-1.5"
                    >
                      Phone Number (Qatar / Intl)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+974 XXXX XXXX"
                      className="w-full bg-[#FAF8F4] border border-[#D8C3A0]/70 px-4 py-3 text-sm text-[#25211E] focus:outline-none focus:border-[#B89A65]"
                    />
                    {errors.phone && <p className="text-xs text-rose-700 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs tracking-[0.12em] uppercase text-[#25211E] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the collection, sizing, or occasion you are inquiring about..."
                    className="w-full bg-[#FAF8F4] border border-[#D8C3A0]/70 px-4 py-3 text-sm text-[#25211E] focus:outline-none focus:border-[#B89A65]"
                  />
                  {errors.message && (
                    <p className="text-xs text-rose-700 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#B89A65] text-white text-xs tracking-[0.16em] uppercase hover:bg-[#a68854] transition-colors"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Editable Qatar Delivery & Policies Section */}
      <section
        id="policies"
        className="py-16 bg-[#F0EBE2]/50 border-t border-[#D8C3A0]/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h3 className="font-serif text-xl text-[#25211E]">Delivery &amp; Shipping</h3>
            <p className="text-xs text-[#77716A] leading-relaxed">
              {SITE_CONFIG.policies.shippingNotice}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl text-[#25211E]">Payment &amp; Order Flow</h3>
            <p className="text-xs text-[#77716A] leading-relaxed">
              {SITE_CONFIG.policies.paymentNotice}
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl text-[#25211E]">Exchanges &amp; Sizing</h3>
            <p className="text-xs text-[#77716A] leading-relaxed">
              {SITE_CONFIG.policies.returnsNotice}
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
