import React, { useState } from 'react';
import { Mail, Github, Linkedin, MessageSquare, Send, ArrowUpRight, CheckCircle2, Instagram } from 'lucide-react';
import { personalInfo } from '../data/socials';

const socialIcons = {
  Instagram: Instagram,
  Github: Github,
  Linkedin: Linkedin,
  MessageSquare: MessageSquare,
  Mail: Mail,
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Pesan Portofolio dari ${formData.name}`);
    const body = encodeURIComponent(
      `Halo Kayla Alia Atarani,\n\n${formData.message}\n\nDari: ${formData.name}\nEmail: ${formData.email}`
    );
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header (No eyebrow kicker) */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F0F6FC] tracking-[-0.025em] font-heading">
            Hubungi Saya
          </h2>
          <p className="text-[#A9C1DC] text-sm mt-2 max-w-md font-sans">
            Terbuka untuk peluang magang, kolaborasi UI/UX, dan pengembangan mobile Flutter.
          </p>
        </div>

        {/* 2-Column Split: Direct Form & Social Channels */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Message Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#0D1D35] border border-[#4A74A7]/30 p-7 sm:p-8 rounded-2xl">
            <h3 className="text-base font-bold text-[#F0F6FC] mb-1 font-heading">Kirim Pesan Langsung</h3>
            <p className="text-xs text-[#A9C1DC] mb-6 font-sans">
              Silakan tulis pesan Anda di bawah ini, saya akan segera merespons melalui email.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="text-xs text-[#DCEAF7] block mb-1.5 font-medium font-heading">
                  Nama Anda
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nama lengkap"
                  className="w-full bg-[#081426] border border-[#4A74A7]/35 focus:border-[#38bdf8] rounded-xl px-4 py-3 text-sm text-[#F0F6FC] placeholder:text-[#7A97B8] transition-colors duration-150"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-xs text-[#DCEAF7] block mb-1.5 font-medium font-heading">
                  Alamat Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@contoh.com"
                  className="w-full bg-[#081426] border border-[#4A74A7]/35 focus:border-[#38bdf8] rounded-xl px-4 py-3 text-sm text-[#F0F6FC] placeholder:text-[#7A97B8] transition-colors duration-150"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-xs text-[#DCEAF7] block mb-1.5 font-medium font-heading">
                  Pesan
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tulis pesan atau tawaran kolaborasi Anda di sini..."
                  className="w-full bg-[#081426] border border-[#4A74A7]/35 focus:border-[#38bdf8] rounded-xl px-4 py-3 text-sm text-[#F0F6FC] placeholder:text-[#7A97B8] transition-colors duration-150 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#38bdf8] hover:bg-[#5ccbfa] text-[#081426] font-bold text-sm py-3.5 rounded-xl transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] font-heading"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Membuka Aplikasi Email</span>
                  </>
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" />
                    <span>Kirim Pesan via Email</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Social Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* WhatsApp Card (Harmonized Celestial Palette) */}
            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-[#0D1D35] border border-[#38bdf8]/40 hover:border-[#38bdf8] flex items-center justify-between group transition-[border-color,transform] duration-200 active:scale-[0.99] block"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#142A44] border border-[#38bdf8]/40 flex items-center justify-center text-[#38bdf8]">
                  <MessageSquare size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#38bdf8] font-semibold font-heading">Respon Cepat</p>
                  <p className="text-sm font-bold text-[#F0F6FC] font-heading">WhatsApp Langsung</p>
                  <p className="text-xs text-[#A9C1DC] tabular-nums">{personalInfo.phone}</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-[#38bdf8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" aria-hidden="true" />
            </a>

            {/* Social List */}
            <div className="bg-[#0D1D35] border border-[#4A74A7]/30 p-5 rounded-2xl space-y-2.5">
              <p className="text-xs font-semibold text-[#F0F6FC] mb-3 font-heading">
                Terhubung di Media Sosial &amp; Profil
              </p>

              {personalInfo.socials.map((social) => {
                const Icon = socialIcons[social.icon] || Mail;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-[#081426] border border-[#4A74A7]/25 hover:border-[#38bdf8]/60 hover:bg-[#142A44]/50 transition-[background-color,border-color] duration-150 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#142A44] border border-[#4A74A7]/35 flex items-center justify-center text-[#DCEAF7] group-hover:text-[#38bdf8] transition-colors duration-150">
                        <Icon size={14} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#F0F6FC] font-heading">{social.name}</p>
                        <p className="text-[11px] text-[#A9C1DC]">{social.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="text-[#7A97B8] group-hover:text-[#38bdf8] transition-colors duration-150" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
