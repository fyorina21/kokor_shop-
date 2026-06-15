import React, { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react'; // <--- Type-only import for verbatimModuleSyntax compliance!
// Interface defining the shape of our state object
interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export const ContactSection: React.FC = () => {
  // useState object structure initialization
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  // Typed ChangeEvent handler for text inputs and textarea
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    
    // Spread operator used to safely update state object fields without direct mutation
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Typed FormEvent handler for form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault(); // Prevents the browser from refreshing the page
    
    // Basic verification check before submission execution
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all fields.');
      return;
    }

    console.log('Form Submitted successfully:', formData);
    setSubmitted(true);
    
    // Clear out form memory inputs
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="bg-[#FDFBF7] py-16 md:py-24 px-6 md:px-16 text-[#2C1B11]">
      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* --- Headers Block --- */}
        <div className="text-center space-y-3">
          <span className="text-[#8B7355] text-[11px] font-bold tracking-[0.25em] uppercase block">
            Get In Touch
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#3E2723]">
            Contact Us
          </h2>
          <p className="text-[#8B7355] text-sm md:text-base font-light tracking-wide max-w-lg mx-auto">
            Questions, catering, or just saying hi — we'd love to hear from you.
          </p>
        </div>

        {/* --- Main Interactive Container --- */}
        <div className="bg-[#FFFDF9] border border-neutral-100/80 rounded-[2.5rem] p-8 md:p-12 shadow-[0_15px_40px_rgba(0,0,0,0.015)]">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 bg-amber-100 text-[#A0522D] rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                ✓
              </div>
              <h3 className="font-serif text-2xl text-[#3E2723]">Message Sent!</h3>
              <p className="text-gray-500 text-sm font-light">Thank you for reaching out. We will get back to you shortly.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="text-xs text-[#A0522D] underline font-medium pt-2"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Name Input Row */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-xs font-semibold text-[#5D4037] tracking-wide">
                  Name
                </label>
                <input 
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full bg-[#FAF6F0] border border-transparent rounded-2xl px-5 py-4 text-sm text-[#2C1B11] placeholder-gray-400 focus:outline-none focus:bg-white focus:border-amber-200 transition-all font-light"
                  required
                />
              </div>

              {/* Email Input Row */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-xs font-semibold text-[#5D4037] tracking-wide">
                  Email
                </label>
                <input 
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full bg-[#FAF6F0] border border-transparent rounded-2xl px-5 py-4 text-sm text-[#2C1B11] placeholder-gray-400 focus:outline-none focus:bg-white focus:border-amber-200 transition-all font-light"
                  required
                />
              </div>

              {/* Message Textarea Row */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-xs font-semibold text-[#5D4037] tracking-wide">
                  Message
                </label>
                <textarea 
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className="w-full bg-[#FAF6F0] border border-transparent rounded-2xl px-5 py-4 text-sm text-[#2C1B11] placeholder-gray-400 focus:outline-none focus:bg-white focus:border-amber-200 transition-all font-light resize-none"
                  required
                />
              </div>

              {/* Submit Trigger Action Button */}
              <button 
                type="submit" 
                className="w-full bg-[#8B4513] hover:bg-[#70360f] text-white font-medium py-4 rounded-full transition-colors duration-200 shadow-sm font-sans tracking-wide text-sm md:text-base mt-2"
              >
                Send Message
              </button>

            </form>
          )}
        </div>

      </div>
    </section>
  );
};

export default ContactSection;