'use client';

import { Dictionary } from '@/i18n/dictionaries';
import brandsData from '@/data/brands.json';
import { useState } from 'react';

export default function Reservation({ dict }: { dict: Dictionary }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    brand: '',
    model: '',
    date: '',
    service: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");
    setIsSuccess(false);

    const combinedMessage = `
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

Vehicle Info:
Brand: ${formData.brand}
Model: ${formData.model}

Reservation Details:
Preferred Date: ${formData.date}
Service Required: ${formData.service}
    `.trim();

    try {
      const response = await fetch("https://medglass-backend.onrender.com/sendEmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          visitorEmail: formData.email,
          subject: `New Reservation Request from ${formData.name}`,
          message: combinedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error("Network error");
      }

      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', brand: '', model: '', date: '', service: '' });

      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error("Submission error:", error);
      setErrorMsg(dict.reservation.errorMsg || "An error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="book" className="py-24 bg-black relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503371062121-a44d8525b42d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="glass p-8 md:p-12 rounded-xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter text-white mb-2">
              {dict.reservation.title} <span className="text-burgundy">{dict.reservation.titleHighlight}</span>
            </h2>
            <p className="text-white/60 font-light">{dict.reservation.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Contact Info Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative group">
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/30 text-white pb-3 focus:outline-none focus:border-burgundy focus:shadow-[0_1px_0_0_#6D001A] transition-colors peer"
                  placeholder=" "
                  required
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 top-0 text-white/50 transform -translate-y-6 text-xs uppercase tracking-widest peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-burgundy transition-all duration-300 pointer-events-none"
                >
                  {dict.reservation.name}
                </label>
              </div>

              <div className="relative group">
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/30 text-white pb-3 focus:outline-none focus:border-burgundy focus:shadow-[0_1px_0_0_#6D001A] transition-colors peer"
                  placeholder=" "
                  required
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-0 top-0 text-white/50 transform -translate-y-6 text-xs uppercase tracking-widest peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-burgundy transition-all duration-300 pointer-events-none"
                >
                  {dict.reservation.email}
                </label>
              </div>
            </div>

            {/* Phone and Brand Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative group">
                <input 
                  type="tel" 
                  id="phone" 
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/30 text-white pb-3 focus:outline-none focus:border-burgundy focus:shadow-[0_1px_0_0_#6D001A] transition-colors peer"
                  placeholder=" "
                  required
                />
                <label 
                  htmlFor="phone" 
                  className="absolute left-0 top-0 text-white/50 transform -translate-y-6 text-xs uppercase tracking-widest peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-burgundy transition-all duration-300 pointer-events-none"
                >
                  {dict.reservation.phone}
                </label>
              </div>

              <div className="relative group">
                <select
                  id="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="w-full border-b bg-black border-white/30 text-white pb-3 focus:outline-none focus:shadow-[0_1px_0_0_#6D001A] transition-colors peer appearance-none"
                  required
                >
                  <option value="" disabled className="bg-black text-white/50">{dict.reservation.brand}</option>
                  <optgroup label="Les plus populaires" className="bg-black text-white">
                    {brandsData.popular.map((brand) => (
                      <option key={`pop-${brand}`} value={brand}>{brand}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Toutes les marques" className="bg-black text-white">
                    {brandsData.all.map((brand) => (
                      <option key={`all-${brand}`} value={brand}>{brand}</option>
                    ))}
                  </optgroup>
                </select>
                <label
                  htmlFor="brand"
                  className="absolute left-0 top-0 text-white/50 transform -translate-y-6 text-xs uppercase tracking-widest peer-focus:text-burgundy transition-all duration-300 pointer-events-none"
                >
                  {dict.reservation.brand}
                </label>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Model and Date Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative group">
                <input
                  type="text"
                  id="model"
                  value={formData.model}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/30 text-white pb-3 focus:outline-none focus:border-burgundy focus:shadow-[0_1px_0_0_#6D001A] transition-colors peer"
                  placeholder=" "
                  required
                />
                <label
                  htmlFor="model"
                  className="absolute left-0 top-0 text-white/50 transform -translate-y-6 text-xs uppercase tracking-widest peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-burgundy transition-all duration-300 pointer-events-none"
                >
                  {dict.reservation.model}
                </label>
              </div>

              <div className="relative group">
                <input
                  type="date"
                  id="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/30 text-white pb-3 focus:outline-none focus:border-burgundy focus:shadow-[0_1px_0_0_#6D001A] transition-colors peer [color-scheme:dark]"
                  required
                />
                <label
                  htmlFor="date"
                  className="absolute left-0 top-0 text-white/50 transform -translate-y-6 text-xs uppercase tracking-widest peer-focus:text-burgundy transition-all duration-300 pointer-events-none"
                >
                  {dict.reservation.date}
                </label>
              </div>
            </div>

            {/* Service Selection */}
            <div className="relative group">
              <select
                id="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-white/30 text-white pb-3 focus:outline-none focus:border-burgundy focus:shadow-[0_1px_0_0_#6D001A] transition-colors peer appearance-none"
                required
              >
                <option value="" disabled className="bg-black text-white/50">{dict.reservation.services.select}</option>
                <option value={dict.reservation.services.ecu} className="bg-black text-white">{dict.reservation.services.ecu}</option>
                <option value={dict.reservation.services.fab} className="bg-black text-white">{dict.reservation.services.fab}</option>
                <option value={dict.reservation.services.aero} className="bg-black text-white">{dict.reservation.services.aero}</option>
                <option value={dict.reservation.services.dyno} className="bg-black text-white">{dict.reservation.services.dyno}</option>
                <option value={dict.reservation.services.other} className="bg-black text-white">{dict.reservation.services.other}</option>
              </select>
              <label
                htmlFor="service"
                className="absolute left-0 top-0 text-white/50 transform -translate-y-6 text-xs uppercase tracking-widest peer-focus:text-burgundy transition-all duration-300 pointer-events-none"
              >
                {dict.reservation.serviceLabel}
              </label>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </div>

            {/* Form Messages */}
            {errorMsg && (
              <div className="p-4 bg-red-900/50 border border-red-500/50 text-red-200 text-sm rounded-sm">
                {errorMsg}
              </div>
            )}
            
            {isSuccess && (
              <div className="p-4 bg-green-900/50 border border-green-500/50 text-green-200 text-sm rounded-sm">
                {dict.reservation.successMsg || "Success!"}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 mt-4 text-white font-bold tracking-widest uppercase rounded-sm transition-all duration-300 ${isSubmitting ? 'bg-burgundy/50 cursor-not-allowed' : 'bg-burgundy glow-burgundy hover:bg-burgundy/90'}`}
            >
              {isSubmitting ? '...' : dict.reservation.cta}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
