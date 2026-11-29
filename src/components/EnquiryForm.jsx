import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Phone, Calendar, Users, MapPin, Mail, Utensils, FileText, ExternalLink, X, Copy } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

const EVENT_TYPES = [
  "Wedding",
  "Engagement",
  "Reception",
  "Birthday",
  "Corporate",
  "Housewarming",
  "Other"
];

const FOOD_PREFERENCES = [
  "Vegetarian",
  "Non-Vegetarian",
  "Both"
];

export default function EnquiryForm({ preselectedEvent }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    eventDate: '',
    eventLocation: '',
    guestCount: '',
    foodPreference: 'Vegetarian',
    additionalRequirements: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRedirectModal, setShowRedirectModal] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  // Sync preselected event from parent if clicked in Services
  useEffect(() => {
    if (preselectedEvent && EVENT_TYPES.includes(preselectedEvent)) {
      setFormData(prev => ({ ...prev, eventType: preselectedEvent }));
    }
  }, [preselectedEvent]);

  const validate = () => {
    const errs = {};

    // Full Name
    if (!formData.fullName.trim()) {
      errs.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 3) {
      errs.fullName = "Name must be at least 3 characters.";
    }

    // Phone Number (Indian 10-digit validation: starts with 6, 7, 8, or 9)
    const cleanPhone = formData.phone.replace(/[\s\-\+]/g, '');
    const indianPhoneRegex = /^(?:91)?[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required for catering coordination.";
    } else if (!indianPhoneRegex.test(cleanPhone)) {
      errs.phone = "Please enter a valid 10-digit Indian phone number (starts with 6-9).";
    }

    // Email Address
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }

    // Event Date
    if (!formData.eventDate) {
      errs.eventDate = "Please select the expected event date.";
    }

    // Event Location
    if (!formData.eventLocation.trim()) {
      errs.eventLocation = "Please specify the event location or city.";
    }

    // Number of Guests
    const count = parseInt(formData.guestCount, 10);
    if (!formData.guestCount) {
      errs.guestCount = "Please enter estimated number of guests.";
    } else if (isNaN(count) || count <= 0) {
      errs.guestCount = "Guest count must be greater than zero.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for field once edited
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Build formatted WhatsApp message
    const formattedText = 
`*NEW CATERING ENQUIRY — SORNA ALAGU CATERING*
---------------------------------------
*Host Name:* ${formData.fullName.trim()}
*Phone:* ${formData.phone.trim()}
*Email:* ${formData.email.trim()}
*Event Type:* ${formData.eventType}
*Event Date:* ${formData.eventDate}
*Event Location:* ${formData.eventLocation.trim()}
*Estimated Guests:* ${formData.guestCount}
*Food Preference:* ${formData.foodPreference}
${formData.additionalRequirements.trim() ? `*Additional Notes:* ${formData.additionalRequirements.trim()}` : ''}
---------------------------------------
_Sent via Sorna Alagu Catering Website Enquiry Form_`;

    setGeneratedMessage(formattedText);

    // Prepare WhatsApp URL
    const encodedText = encodeURIComponent(formattedText);
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedText}`;

    // Show friendly modal explaining that WhatsApp is opening
    setShowRedirectModal(true);
    setIsSubmitting(false);

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = () => {
    if (generatedMessage) {
      navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleOpenAgain = () => {
    const encodedText = encodeURIComponent(generatedMessage);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <section id="enquire" className="py-24 bg-cream-200 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-maroon-800 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
            <span>EVENT ENQUIRY</span>
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950 tracking-tight">
            PLAN YOUR CATERING EXPERIENCE
          </h2>
          <p className="mt-4 text-sm sm:text-base text-darkbrown/80 font-light">
            Fill in your celebration details below. Your submission directly formats a detailed WhatsApp enquiry to our catering team for prompt consultation and availability.
          </p>
        </div>

        {/* The Form Card */}
        <div className="bg-white rounded-xl shadow-luxury border border-gold-500/25 p-6 sm:p-10 relative">
          
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh Sundaram"
                    className={`w-full px-4 py-3 text-sm rounded border ${
                      errors.fullName ? 'border-red-500 focus:ring-red-400' : 'border-gold-500/30 focus:border-maroon-800 focus:ring-maroon-800/20'
                    } bg-cream-50/50 text-darkbrown focus:outline-none focus:ring-2 transition-all`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9688342430"
                    className={`w-full px-4 py-3 text-sm rounded border ${
                      errors.phone ? 'border-red-500 focus:ring-red-400' : 'border-gold-500/30 focus:border-maroon-800 focus:ring-maroon-800/20'
                    } bg-cream-50/50 text-darkbrown focus:outline-none focus:ring-2 transition-all`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. yourname@example.com"
                  className={`w-full px-4 py-3 text-sm rounded border ${
                    errors.email ? 'border-red-500 focus:ring-red-400' : 'border-gold-500/30 focus:border-maroon-800 focus:ring-maroon-800/20'
                  } bg-cream-50/50 text-darkbrown focus:outline-none focus:ring-2 transition-all`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Event Type */}
              <div>
                <label htmlFor="eventType" className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Event Type <span className="text-red-600">*</span>
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-sm rounded border border-gold-500/30 focus:border-maroon-800 focus:ring-maroon-800/20 bg-cream-50/50 text-darkbrown focus:outline-none focus:ring-2 transition-all"
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type} Catering
                    </option>
                  ))}
                </select>
              </div>

              {/* Event Date */}
              <div>
                <label htmlFor="eventDate" className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Event Date <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  id="eventDate"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-3 text-sm rounded border ${
                    errors.eventDate ? 'border-red-500 focus:ring-red-400' : 'border-gold-500/30 focus:border-maroon-800 focus:ring-maroon-800/20'
                  } bg-cream-50/50 text-darkbrown focus:outline-none focus:ring-2 transition-all`}
                />
                {errors.eventDate && (
                  <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.eventDate}</span>
                  </p>
                )}
              </div>

              {/* Number of Guests */}
              <div>
                <label htmlFor="guestCount" className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Estimated Number of Guests <span className="text-red-600">*</span>
                </label>
                <input
                  type="number"
                  id="guestCount"
                  name="guestCount"
                  min="1"
                  value={formData.guestCount}
                  onChange={handleChange}
                  placeholder="e.g. 250"
                  className={`w-full px-4 py-3 text-sm rounded border ${
                    errors.guestCount ? 'border-red-500 focus:ring-red-400' : 'border-gold-500/30 focus:border-maroon-800 focus:ring-maroon-800/20'
                  } bg-cream-50/50 text-darkbrown focus:outline-none focus:ring-2 transition-all`}
                />
                {errors.guestCount && (
                  <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.guestCount}</span>
                  </p>
                )}
              </div>

              {/* Event Location */}
              <div className="sm:col-span-2">
                <label htmlFor="eventLocation" className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Event Venue / City / Location <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="eventLocation"
                  name="eventLocation"
                  value={formData.eventLocation}
                  onChange={handleChange}
                  placeholder="e.g. Sri Krishna Kalyana Mandapam, Amravathi Pudhur"
                  className={`w-full px-4 py-3 text-sm rounded border ${
                    errors.eventLocation ? 'border-red-500 focus:ring-red-400' : 'border-gold-500/30 focus:border-maroon-800 focus:ring-maroon-800/20'
                  } bg-cream-50/50 text-darkbrown focus:outline-none focus:ring-2 transition-all`}
                />
                {errors.eventLocation && (
                  <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.eventLocation}</span>
                  </p>
                )}
              </div>

              {/* Food Preference */}
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Food Preference
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {FOOD_PREFERENCES.map((pref) => (
                    <label
                      key={pref}
                      className={`flex items-center justify-center p-3 rounded border text-xs font-semibold cursor-pointer transition-all ${
                        formData.foodPreference === pref
                          ? 'border-maroon-800 bg-maroon-800 text-gold-200 shadow-sm'
                          : 'border-gold-500/30 bg-cream-50/60 text-darkbrown/80 hover:bg-cream-100'
                      }`}
                    >
                      <input
                        type="radio"
                        name="foodPreference"
                        value={pref}
                        checked={formData.foodPreference === pref}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span>{pref}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Additional Requirements */}
              <div className="sm:col-span-2">
                <label htmlFor="additionalRequirements" className="block text-xs font-semibold uppercase tracking-wider text-maroon-950 mb-2">
                  Additional Requirements / Specific Menus (Optional)
                </label>
                <textarea
                  id="additionalRequirements"
                  name="additionalRequirements"
                  rows="3"
                  value={formData.additionalRequirements}
                  onChange={handleChange}
                  placeholder="Tell us about specific dish preferences, leaf vs buffet serving, muhurtham timing, welcome drink requests, etc."
                  className="w-full px-4 py-3 text-sm rounded border border-gold-500/30 focus:border-maroon-800 focus:ring-maroon-800/20 bg-cream-50/50 text-darkbrown focus:outline-none focus:ring-2 transition-all"
                />
              </div>

            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-8 text-xs sm:text-sm font-bold tracking-widest uppercase text-white bg-maroon-800 hover:bg-maroon-900 rounded-sm shadow-lg hover:shadow-maroon-950/20 transition-all flex items-center justify-center space-x-2 active:scale-[0.99] cursor-pointer"
              >
                <Send className="w-4 h-4 text-gold-400" />
                <span>SUBMIT ENQUIRY VIA WHATSAPP</span>
              </button>
              
              <p className="mt-3 text-center text-xs text-darkbrown/70 leading-relaxed">
                Submitting will open your WhatsApp application with your enquiry details pre-formatted for direct delivery to <strong className="text-maroon-950">+91 {BUSINESS_INFO.phone}</strong>.
              </p>
            </div>

          </form>

        </div>

      </div>

      {/* WhatsApp Redirect Informational Modal */}
      <AnimatePresence>
        {showRedirectModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative border-2 border-gold-400"
            >
              <button
                type="button"
                onClick={() => setShowRedirectModal(false)}
                className="absolute top-4 right-4 text-darkbrown/60 hover:text-darkbrown"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-4">
                  <ExternalLink className="w-7 h-7" />
                </div>

                <h3 className="font-serif text-2xl font-bold text-maroon-950">
                  Opening WhatsApp
                </h3>

                <p className="mt-3 text-sm text-darkbrown/85 leading-relaxed">
                  We have prepared your full catering enquiry for <strong>Sorna Alagu Catering</strong>.
                </p>

                <div className="mt-4 p-4 rounded-md bg-cream-100 border border-gold-500/20 text-left text-xs font-mono text-darkbrown/90 whitespace-pre-wrap max-h-40 overflow-y-auto">
                  {generatedMessage}
                </div>

                <div className="mt-4 p-3 rounded bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
                  <strong>Important:</strong> WhatsApp has been launched in a new tab. Please make sure to press <strong>"Send"</strong> in WhatsApp to deliver the message to our team.
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenAgain}
                    className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-green-600 hover:bg-green-700 rounded transition-colors"
                  >
                    Open WhatsApp Again
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-darkbrown bg-cream-200 hover:bg-cream-300 rounded transition-colors flex items-center justify-center space-x-1"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? "Copied!" : "Copy Details"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowRedirectModal(false)}
                    className="w-full sm:w-auto px-5 py-2.5 text-xs font-medium text-darkbrown/70 hover:text-darkbrown"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
