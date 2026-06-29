import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaUniversity, FaGithub, FaLinkedin, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitError('');
    setIsSubmitting(true);

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setSubmitError(
        'EmailJS is not configured. Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to a .env file and restart the dev server.'
      );
      setIsSubmitting(false);
      return;
    }

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: '', email: '', message: '' });

        const duration = 2.5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function() {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
      })
      .catch((error) => {
        console.error('EmailJS error', error);
        setIsSubmitting(false);
        setSubmitError('Sorry, the message could not be sent. Please try again later.');
      });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#080c16]">
      {/* Background gradients */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accentIndigo/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-accentCyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight"
          >
            Get In{' '}
            <span className="bg-gradient-to-r from-accentIndigo via-accentPurple to-accentCyan bg-clip-text text-transparent">
              Touch
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-accentIndigo mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Let's talk!</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Have an exciting project idea, internship opportunity, or simply want to say hello? Drop a message and let's build something awesome together!
              </p>
            </div>

            {/* Quick Details Cards */}
            <div className="flex flex-col gap-4">
              {/* Email Card */}
              <a 
                href="mailto:vickydevq@gmail.com" 
                className="glass-card p-4 rounded-xl flex items-center gap-4 hover:border-accentIndigo/30 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-accentIndigo/10 text-accentIndigo text-lg group-hover:scale-110 transition-transform">
                  <FaEnvelope />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold uppercase block">Email Me</span>
                  <span className="text-sm font-medium text-white group-hover:text-accentIndigo transition-colors">
                vickydevq@gmail.com
                  </span>
                </div>
              </a>

              {/* Phone Card */}
              <a 
                href="tel:+918807993454" 
                className="glass-card p-4 rounded-xl flex items-center gap-4 hover:border-accentPurple/30 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-accentPurple/10 text-accentPurple text-lg group-hover:scale-110 transition-transform">
                  <FaPhoneAlt />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold uppercase block">Call Me</span>
                  <span className="text-sm font-medium text-white group-hover:text-accentPurple transition-colors">
                    +91 8807993454
                  </span>
                </div>
              </a>

              {/* College Email Card */}
              <a 
                href="mailto:2212028.it@nec.edu.in" 
                className="glass-card p-4 rounded-xl flex items-center gap-4 hover:border-accentCyan/30 transition-all duration-300 group"
              >
                <div className="p-3 rounded-lg bg-accentCyan/10 text-accentCyan text-lg group-hover:scale-110 transition-transform">
                  <FaUniversity />
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-semibold uppercase block">College Email</span>
                  <span className="text-sm font-medium text-white group-hover:text-accentCyan transition-colors">
                    2315053@nec.edu.in
                  </span>
                </div>
              </a>
            </div>

            {/* Social Icons footer of column */}
            <div className="flex gap-4 mt-4">
              <a
                href="https://github.com/DevaVigneshK"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all text-xl"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/devaaz"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all text-xl"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Form with status indicator */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-white/10 relative shadow-xl">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Name Input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-semibold text-gray-300">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                          errors.name ? 'border-red-500' : 'border-white/10'
                        } text-white placeholder-gray-500 focus:outline-none focus:border-accentIndigo transition-colors`}
                      />
                      {errors.name && <span className="text-xs text-red-500 mt-1">{errors.name}</span>}
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-semibold text-gray-300">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                          errors.email ? 'border-red-500' : 'border-white/10'
                        } text-white placeholder-gray-500 focus:outline-none focus:border-accentIndigo transition-colors`}
                      />
                      {errors.email && <span className="text-xs text-red-500 mt-1">{errors.email}</span>}
                    </div>

                    {/* Message Input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-sm font-semibold text-gray-300">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message here..."
                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${
                          errors.message ? 'border-red-500' : 'border-white/10'
                        } text-white placeholder-gray-500 focus:outline-none focus:border-accentIndigo transition-colors resize-none`}
                      />
                      {errors.message && <span className="text-xs text-red-500 mt-1">{errors.message}</span>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-4 rounded-xl bg-gradient-to-r from-accentIndigo to-accentPurple text-white font-semibold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:scale-[1.01] transition-all disabled:opacity-50 disabled:hover:shadow-none"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          Send Message <FaPaperPlane className="text-sm" />
                        </>
                      )}
                    </button>
                    {submitError && (
                      <p className="text-sm text-red-400 mt-2">{submitError}</p>
                    )}
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <FaCheckCircle className="text-6xl text-emerald-500 mb-6 animate-bounce" />
                    <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-gray-400 max-w-sm mb-8">
                      Thank you for reaching out, Devavignesh has received your message and will reply shortly.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 rounded-xl border border-white/10 bg-white/5 text-gray-200 font-semibold hover:bg-white/10 hover:text-white transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
