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
    <section id="contact" className="py-24 px-5 sm:px-8 relative">
      <div className="max-w-[1260px] mx-auto space-y-10">
        
        {/* Section Header (daffaputra.id 04 / SAY HELLO -> Mari Terhubung) */}
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.23em] uppercase text-[#00e5c3]">
            04 / SAY HELLO
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.05em] leading-[1.02] text-[#f1f7f5] font-heading">
            Mari <span className="text-[#00e5c3]">Terhubung</span>
          </h2>
          <p className="text-[#899792] text-sm font-sans">
            Terbuka untuk peluang magang, kolaborasi UI/UX, dan pengembangan mobile Flutter.
          </p>
        </div>

        {/* Wide Contact Panel */}
        <div className="rounded-[12px] bg-[#0e1613]/85 border border-[#ddfff6]/[0.09] p-6 sm:p-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#ddfff6]/[0.08]">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#00e5c3] mb-1">
                DIRECT CONTACT
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#f1f7f5] font-heading tracking-tight">
                Kontak <span className="text-[#00e5c3]">Kayla Alia Atarani.</span>
              </h3>
            </div>
            <span className="px-3 py-1.5 rounded-[8px] bg-[#0a0d0c] border border-[#ddfff6]/[0.09] font-mono text-[11px] text-[#899792] tabular-nums">
              0{personalInfo.socials.length + 1} CHANNELS
            </span>
          </div>

          {/* 2-Column Split: Form & Stacked Channel Rows */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Direct Message Form (6 cols) */}
            <div className="lg:col-span-6 bg-[#0a0d0c]/85 border border-[#ddfff6]/[0.08] p-6 sm:p-7 rounded-[10px]">
              <h4 className="text-sm font-bold text-[#f1f7f5] mb-1 font-heading">Kirim Pesan Langsung</h4>
              <p className="text-xs text-[#899792] mb-5 font-sans">
                Silakan tulis pesan Anda di bawah ini, saya akan segera merespons melalui email.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="text-xs text-[#b7c4c0] block mb-1.5 font-mono">
                    Nama Anda
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nama lengkap"
                    className="w-full bg-[#0e1613] border border-[#ddfff6]/[0.1] focus:border-[#00e5c3] rounded-[8px] px-4 py-3 text-sm text-[#f1f7f5] placeholder:text-[#899792]/70 transition-colors duration-150"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-xs text-[#b7c4c0] block mb-1.5 font-mono">
                    Alamat Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@contoh.com"
                    className="w-full bg-[#0e1613] border border-[#ddfff6]/[0.1] focus:border-[#00e5c3] rounded-[8px] px-4 py-3 text-sm text-[#f1f7f5] placeholder:text-[#899792]/70 transition-colors duration-150"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-xs text-[#b7c4c0] block mb-1.5 font-mono">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tulis pesan atau tawaran kolaborasi Anda di sini..."
                    className="w-full bg-[#0e1613] border border-[#ddfff6]/[0.1] focus:border-[#00e5c3] rounded-[8px] px-4 py-3 text-sm text-[#f1f7f5] placeholder:text-[#899792]/70 transition-colors duration-150 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#00e5c3] hover:bg-[#63f6dc] text-[#06201b] font-semibold text-xs py-3.5 rounded-[8px] transition-[background-color,transform] duration-150 active:scale-[0.98] font-heading"
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>Membuka Aplikasi Email</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} aria-hidden="true" />
                      <span>Kirim Pesan via Email</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Stacked Channel Rows (6 cols, daffaputra.id Contact Row Style) */}
            <div className="lg:col-span-6 space-y-3">
              {/* WhatsApp Direct Row */}
              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-[8px] bg-[#0a0d0c]/85 border border-[#00e5c3]/30 hover:border-[#00e5c3] hover:bg-[#10221d] transition-[background-color,border-color] duration-150 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[8px] bg-[#0e1613] border border-[#00e5c3]/35 flex items-center justify-center text-[#00e5c3]">
                    <MessageSquare size={17} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#f1f7f5] font-heading">WhatsApp Langsung</p>
                    <p className="text-xs text-[#899792] font-mono tabular-nums">{personalInfo.phone}</p>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-[#899792] group-hover:text-[#00e5c3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150" aria-hidden="true" />
              </a>

              {/* Social & Email Rows */}
              {personalInfo.socials.map((social) => {
                const Icon = socialIcons[social.icon] || Mail;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-[8px] bg-[#0a0d0c]/85 border border-[#ddfff6]/[0.08] hover:border-[#00e5c3]/50 hover:bg-[#10221d] transition-[background-color,border-color] duration-150 group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-[8px] bg-[#0e1613] border border-[#ddfff6]/[0.09] flex items-center justify-center text-[#00e5c3]">
                        <Icon size={16} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#f1f7f5] font-heading">{social.name}</p>
                        <p className="text-xs text-[#899792] font-mono">{social.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#899792] group-hover:text-[#00e5c3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150" aria-hidden="true" />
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
