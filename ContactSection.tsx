import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Navigation,
} from 'lucide-react';
import { HOTEL_CONTACT } from '../data/hotelData';
import { HeritageDivider } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';

interface ContactSectionProps {
  t: TranslationPack['contact'];
  bookingMessage: string;
}

export function ContactSection({ t, bookingMessage }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#FAF6F0] dark:bg-[#170D08] text-[#24150E] dark:text-[#FAF6F0] transition-colors duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs tracking-[0.22em] uppercase text-[#9D7635] dark:text-[#E2C382] font-semibold mb-3">
            {t.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24150E] dark:text-[#FAF6F0] [text-wrap:balance]">
            {t.title}
          </h2>
          <HeritageDivider tone="dark" className="my-5" />
          <p className="text-[15px] sm:text-base text-[#563C2E] dark:text-[#E7D8C5]/80 leading-relaxed">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Contact Info + Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#FFFFFF] dark:bg-[#24150E] border border-[#24150E]/10 dark:border-[#C89D54]/25 rounded-sm p-7 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#24150E] dark:text-[#FAF6F0]">
                {t.directInfo}
              </h3>

              <div className="mt-6 space-y-5 text-sm text-[#4B3427] dark:text-[#E7D8C5]/85">
                <div className="group flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#9D7635] dark:text-[#E2C382] group-hover:text-[#C89D54] dark:group-hover:text-[#ECCF96] shrink-0 mt-0.5 contact-icon-interactive" strokeWidth={1.6} />
                  <div>
                    <p className="font-semibold text-[#24150E] dark:text-[#FAF6F0]">{HOTEL_CONTACT.addressLine1}</p>
                    <p>{HOTEL_CONTACT.addressLine2}</p>
                  </div>
                </div>

                <div className="group flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-[#9D7635] dark:text-[#E2C382] group-hover:text-[#C89D54] dark:group-hover:text-[#ECCF96] shrink-0 contact-icon-interactive" strokeWidth={1.6} />
                  <a
                    href={`tel:${HOTEL_CONTACT.phoneHref}`}
                    className="font-medium text-[#24150E] dark:text-[#FAF6F0] hover:text-[#9D7635] dark:hover:text-[#E2C382] transition-colors tabular-nums"
                  >
                    {HOTEL_CONTACT.phone}
                  </a>
                </div>

                <div className="group flex items-center gap-3.5">
                  <MessageCircle className="w-5 h-5 text-[#9D7635] dark:text-[#E2C382] group-hover:text-[#C89D54] dark:group-hover:text-[#ECCF96] shrink-0 contact-icon-interactive" strokeWidth={1.6} />
                  <a
                    href={`https://wa.me/${HOTEL_CONTACT.whatsapp}?text=${encodeURIComponent(
                      bookingMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#24150E] dark:text-[#FAF6F0] hover:text-[#9D7635] dark:hover:text-[#E2C382] transition-colors tabular-nums"
                  >
                    {t.whatsappLabel}: {HOTEL_CONTACT.whatsappDisplay}
                  </a>
                </div>

                <div className="group flex items-center gap-3.5">
                  <Mail className="w-5 h-5 text-[#9D7635] dark:text-[#E2C382] group-hover:text-[#C89D54] dark:group-hover:text-[#ECCF96] shrink-0 contact-icon-interactive" strokeWidth={1.6} />
                  <a
                    href={`mailto:${HOTEL_CONTACT.email}`}
                    className="font-medium text-[#24150E] dark:text-[#FAF6F0] hover:text-[#9D7635] dark:hover:text-[#E2C382] transition-colors"
                  >
                    {HOTEL_CONTACT.email}
                  </a>
                </div>
              </div>

              {/* WhatsApp + Social Media Row */}
              <div className="mt-7 pt-6 border-t border-[#24150E]/10 dark:border-[#C89D54]/20 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={`https://wa.me/${HOTEL_CONTACT.whatsapp}?text=${encodeURIComponent(
                    bookingMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF6F0] dark:text-[#170D08] bg-[#24150E] dark:bg-[#C89D54] hover:bg-[#3B2418] dark:hover:bg-[#E2C382] rounded-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#E2C382] dark:text-[#170D08]" />
                  {t.whatsappBtn}
                </a>
              </div>
            </div>

            {/* Concierge Message Form */}
            <div className="mt-8 pt-7 border-t border-[#24150E]/10 dark:border-[#C89D54]/20">
              <h4 className="font-serif text-xl font-semibold text-[#24150E] dark:text-[#FAF6F0] mb-4">
                {t.sendInquiry}
              </h4>

              {submitted ? (
                <div className="p-5 bg-[#FAF6F0] dark:bg-[#170D08] border border-[#C89D54]/40 rounded-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#9D7635] dark:text-[#E2C382] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-[#24150E] dark:text-[#FAF6F0]">
                      {t.receivedTitle}
                    </p>
                    <p className="text-xs text-[#563C2E] dark:text-[#E7D8C5]/80 mt-1 leading-relaxed">
                      Thank you, {name}. Our Jaffna reservations desk will respond to {email} shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="mt-3 text-xs font-semibold text-[#9D7635] dark:text-[#E2C382] underline underline-offset-4 cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {error && (
                    <p className="text-xs text-[#9A2D24] dark:text-red-200 bg-[#9A2D24]/8 dark:bg-red-950/60 border border-[#9A2D24]/25 dark:border-red-400/35 px-3 py-2 rounded-sm">
                      {error}
                    </p>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                        {t.fullName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aaravindhan Selvam"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F0] dark:bg-[#170D08] border border-[#24150E]/15 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                        {t.emailAddress}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="guest@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F0] dark:bg-[#170D08] border border-[#24150E]/15 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                      {t.phoneOptional}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="074 074 3558"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F0] dark:bg-[#170D08] border border-[#24150E]/15 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#563C2E] dark:text-[#E7D8C5]/85 mb-1">
                      {t.message}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred dates, suite interest, or event inquiry..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6F0] dark:bg-[#170D08] border border-[#24150E]/15 dark:border-[#C89D54]/30 text-[#24150E] dark:text-[#FAF6F0] rounded-sm focus:outline-none focus:border-[#C89D54] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all duration-200 cursor-pointer"
                  >
                    {t.submit}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right Column: Jaffna Heritage Location Map Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#24150E] text-[#FAF6F0] rounded-sm overflow-hidden border border-[#C89D54]/25 flex flex-col justify-between"
          >
            {/* Stylized Architectural Map Canvas of Nallur & Jaffna */}
            <div className="relative flex-1 min-h-[340px] bg-[#1C100B] overflow-hidden p-6 flex flex-col justify-between">
              <svg
                viewBox="0 0 600 420"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full object-cover opacity-85"
                aria-hidden="true"
              >
                {/* Jaffna Lagoon Waters */}
                <path
                  d="M0 330 C140 315, 240 355, 360 340 C460 328, 530 350, 600 335 L600 420 L0 420 Z"
                  fill="#2B1C14"
                />
                {/* Subtle Grid Lines */}
                <g stroke="#C89D54" strokeOpacity="0.1" strokeWidth="1">
                  <line x1="0" y1="90" x2="600" y2="90" />
                  <line x1="0" y1="180" x2="600" y2="180" />
                  <line x1="0" y1="270" x2="600" y2="270" />
                  <line x1="150" y1="0" x2="150" y2="420" />
                  <line x1="300" y1="0" x2="300" y2="420" />
                  <line x1="450" y1="0" x2="450" y2="420" />
                </g>

                {/* Primary Roads: Temple Road, Point Pedro Rd, KKS Rd, Hospital St */}
                <path d="M80 40 L260 280 L340 340" stroke="#C89D54" strokeOpacity="0.35" strokeWidth="2.5" />
                <path d="M40 205 L560 155" stroke="#C89D54" strokeOpacity="0.45" strokeWidth="3" />
                <path d="M350 30 L330 335" stroke="#C89D54" strokeOpacity="0.32" strokeWidth="2.5" />
                <path d="M210 190 L470 250" stroke="#C89D54" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="5 5" />

                {/* Landmark Nodes */}
                {/* Nallur Kandaswamy Kovil */}
                <circle cx="405" cy="170" r="6" fill="#24150E" stroke="#E2C382" strokeWidth="1.8" />
                <text x="418" y="166" fill="#E2C382" fontSize="12" fontFamily="serif">
                  Nallur Kandaswamy Kovil
                </text>
                <text x="418" y="182" fill="#FAF6F0" fillOpacity="0.6" fontSize="10">
                  1.2 km · 4 min
                </text>

                {/* Jaffna Fort */}
                <circle cx="170" cy="295" r="5" fill="#24150E" stroke="#C89D54" strokeWidth="1.5" />
                <text x="90" y="280" fill="#FAF6F0" fillOpacity="0.82" fontSize="11" fontFamily="serif">
                  Historic Jaffna Fort
                </text>
                <text x="90" y="294" fill="#FAF6F0" fillOpacity="0.55" fontSize="9.5">
                  3.4 km · 9 min
                </text>

                {/* Jaffna Railway Station */}
                <circle cx="245" cy="215" r="5" fill="#24150E" stroke="#C89D54" strokeWidth="1.5" />
                <text x="115" y="218" fill="#FAF6F0" fillOpacity="0.82" fontSize="11" fontFamily="serif">
                  Jaffna Station
                </text>

                {/* Yaazh Empire Hotel Pin */}
                <circle cx="338" cy="176" r="24" fill="#C89D54" fillOpacity="0.16" />
                <circle cx="338" cy="176" r="11" fill="#C89D54" />
                <circle cx="338" cy="176" r="4.5" fill="#170D08" />
              </svg>

              {/* Top Coordinate Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#E2C382] font-medium">
                  Nallur Heritage Quarter · Jaffna
                </span>
                <span className="text-xs text-[#FAF6F0]/75 tabular-nums font-mono">
                  {HOTEL_CONTACT.coordinates}
                </span>
              </div>

              {/* Bottom Pin Legend */}
              <div className="relative z-10 bg-[#170D08]/88 backdrop-blur-md border border-[#C89D54]/30 rounded-sm p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#E2C382]">
                    {t.hotelLocation}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#FAF6F0] mt-0.5">
                    Yaazh Empire Hotel
                  </h3>
                  <p className="text-xs text-[#FAF6F0]/75 mt-1">
                    {HOTEL_CONTACT.addressLine1}, {HOTEL_CONTACT.addressLine2}
                  </p>
                </div>

                <a
                  href={HOTEL_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] to-[#C89D54] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all shrink-0 whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  {t.openGoogleMaps}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Landmarks Strip */}
            <div className="bg-[#1A0F0A] border-t border-[#C89D54]/20 px-6 py-5 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="font-serif text-lg text-[#E2C382] tabular-nums">4 min</p>
                <p className="text-[11px] text-[#FAF6F0]/70 mt-0.5">Nallur Kovil</p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#E2C382] tabular-nums">9 min</p>
                <p className="text-[11px] text-[#FAF6F0]/70 mt-0.5">Jaffna Fort</p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#E2C382] tabular-nums">28 min</p>
                <p className="text-[11px] text-[#FAF6F0]/70 mt-0.5">Jaffna Airport</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
