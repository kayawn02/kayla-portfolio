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
        
        {/* Clean Section Header */}
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.05] text-[#E5FFF5] font-heading">
            Kontak
          </h2>
          <p className="text-[#8EB2D9] text-sm font-sans">
            Hubungi saya untuk diskusi projek, magang, atau kolaborasi.
          </p>
        </div>

        {/* Contact Container */}
        <div className="rounded-[12px] bg-[#0B2352]/85 border border-[#73D9C2]/15 p-6 sm:p-10">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Direct Message Form (6 cols) */}
            <div className="lg:col-span-6 bg-[#071A3D]/85 border border-[#174EA6]/50 p-6 sm:p-7 rounded-[10px]">
              <h3 className="text-base font-bold text-[#E5FFF5] mb-1 font-heading">Kirim Pesan</h3>
              <p className="text-xs text-[#8EB2D9] mb-5 font-sans">
                Tulis pesan Anda di bawah ini untuk mengirim melalui email.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="text-xs text-[#B8D4F0] block mb-1.5 font-mono">
                    Nama Anda
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nama lengkap"
                    className="w-full bg-[#05132E] border border-[#174EA6]/60 focus:border-[#16A6B6] rounded-[8px] px-4 py-3 text-sm text-[#E5FFF5] placeholder:text-[#8EB2D9]/60 transition-colors duration-150"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-xs text-[#B8D4F0] block mb-1.5 font-mono">
                    Alamat Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@contoh.com"
                    className="w-full bg-[#05132E] border border-[#174EA6]/60 focus:border-[#16A6B6] rounded-[8px] px-4 py-3 text-sm text-[#E5FFF5] placeholder:text-[#8EB2D9]/60 transition-colors duration-150"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-xs text-[#B8D4F0] block mb-1.5 font-mono">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tulis pesan Anda di sini..."
                    className="w-full bg-[#05132E] border border-[#174EA6]/60 focus:border-[#16A6B6] rounded-[8px] px-4 py-3 text-sm text-[#E5FFF5] placeholder:text-[#8EB2D9]/60 transition-colors duration-150 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[#16A6B6] hover:bg-[#73D9C2] text-[#05132E] font-semibold text-xs py-3.5 rounded-[8px] transition-[background-color,transform] duration-150 active:scale-[0.98] font-heading"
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

            {/* Stacked Channel Rows (6 cols) */}
            <div className="lg:col-span-6 space-y-3">
              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-[8px] bg-[#071A3D]/85 border border-[#16A6B6]/45 hover:border-[#73D9C2] hover:bg-[#10306D] transition-[background-color,border-color] duration-150 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-[8px] bg-[#0B2352] border border-[#16A6B6]/45 flex items-center justify-center text-[#73D9C2]">
                    <MessageSquare size={17} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#E5FFF5] font-heading">WhatsApp</p>
                    <p className="text-xs text-[#8EB2D9] font-mono tabular-nums">{personalInfo.phone}</p>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-[#8EB2D9] group-hover:text-[#73D9C2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150" aria-hidden="true" />
              </a>

              {personalInfo.socials.map((social) => {
                const Icon = socialIcons[social.icon] || Mail;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-[8px] bg-[#071A3D]/85 border border-[#174EA6]/50 hover:border-[#16A6B6] hover:bg-[#10306D] transition-[background-color,border-color] duration-150 group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-[8px] bg-[#0B2352] border border-[#174EA6]/50 flex items-center justify-center text-[#73D9C2]">
                        <Icon size={16} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#E5FFF5] font-heading">{social.name}</p>
                        <p className="text-xs text-[#8EB2D9] font-mono">{social.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight size={15} className="text-[#8EB2D9] group-hover:text-[#73D9C2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150" aria-hidden="true" />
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
