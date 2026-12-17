import React, { useState } from 'react';
import { Award, CheckCircle2, ExternalLink, MapPin, Send } from 'lucide-react';
import { content } from '../data/content';
import { MagneticButton } from './MagneticButton';

export const RecognitionAndContact: React.FC = () => {
  const { recognition, contact } = content;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${name.trim() || 'Collaboration / Internship'}`
    );
    const body = encodeURIComponent(
      `From: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSubmittedNote(`TX_QUEUED // Opening mail client to ${contact.email}`);
  };

  return (
    <>
      {/* RECOGNITION */}
      <section id="recognition" className="reveal-section relative z-20 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-7">
          <p className="font-mono text-xs tracking-wider text-[#2CC5FF]">{recognition.gcode}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#E8EAED] sm:text-3xl">
            Recognition &amp; Credentials
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {recognition.items.map((item) => (
            <article
              key={item.title}
              className="flex items-start gap-3.5 rounded-xl border border-[#232A35] bg-[#11151B]/85 p-4"
            >
              <div className="mt-0.5 rounded-md border border-[#232A35] bg-[#0B0D10] p-2 text-[#FF6B1A]">
                <Award className="h-4 w-4" />
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-widest text-[#2BD97C]">
                  {item.code}
                </span>
                <h3 className="mt-1 text-sm font-semibold text-[#E8EAED] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#8F9AA8]">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT TERMINAL */}
      <section id="contact" className="reveal-section relative z-20 mx-auto max-w-6xl scroll-mt-24 px-4 pt-12 pb-20 sm:px-6 lg:pt-16 lg:pb-28">
        <div className="grid gap-8 rounded-2xl border border-[#232A35] bg-[#11151B]/95 p-6 sm:p-8 lg:grid-cols-12">
          {/* Left: Direct channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-wider text-[#FF6B1A]">{contact.gcode}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E8EAED]">Get in Touch</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A8B2BF]">{contact.promptNote}</p>

            <div className="mt-6 space-y-3 font-mono text-xs">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center justify-between rounded-lg border border-[#232A35] bg-[#0B0D10] px-3.5 py-2.5 text-[#E8EAED] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
              >
                <span>EMAIL</span>
                <span className="truncate pl-3">{contact.email}</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#232A35] bg-[#0B0D10] px-3.5 py-2.5 text-[#E8EAED] transition-colors hover:border-[#2CC5FF] hover:text-[#2CC5FF]"
              >
                <span>LINKEDIN</span>
                <span className="inline-flex items-center gap-1.5">
                  {contact.linkedinLabel}
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#232A35] bg-[#0B0D10] px-3.5 py-2.5 text-[#E8EAED] transition-colors hover:border-[#2BD97C] hover:text-[#2BD97C]"
              >
                <span>GITHUB</span>
                <span className="inline-flex items-center gap-1.5">
                  {contact.githubLabel}
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>

              <div className="flex items-center justify-between rounded-lg border border-[#1E2530] bg-[#0B0D10]/60 px-3.5 py-2.5 text-[#8F9AA8]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#FF6B1A]" />
                  LOCATION
                </span>
                <span>{contact.location}</span>
              </div>
            </div>
          </div>

          {/* Right: Terminal prompt contact form wired to mailto */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[#232A35] bg-[#0B0D10] p-5 lg:col-span-7"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#1D2430] pb-3 font-mono text-[11px] text-[#8F9AA8]">
              <span>gourisankar@workbench:~/comms$ ./send_message.sh</span>
              <span className="text-[#2BD97C]">BAUD 115200</span>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-xs text-[#2CC5FF]">
                  &gt; INPUT_NAME *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name or lab"
                  className="mt-1.5 w-full rounded-md border border-[#232A35] bg-[#11151B] px-3 py-2 font-mono text-sm text-[#E8EAED] placeholder-[#5F6A78] focus:border-[#FF6B1A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono text-xs text-[#2CC5FF]">
                  &gt; RETURN_EMAIL *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-md border border-[#232A35] bg-[#11151B] px-3 py-2 font-mono text-sm text-[#E8EAED] placeholder-[#5F6A78] focus:border-[#FF6B1A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-xs text-[#2CC5FF]">
                  &gt; PAYLOAD_MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe the project, internship, or collaboration..."
                  className="mt-1.5 w-full rounded-md border border-[#232A35] bg-[#11151B] px-3 py-2 font-mono text-sm text-[#E8EAED] placeholder-[#5F6A78] focus:border-[#FF6B1A] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <MagneticButton type="submit" variant="primary">
                  <Send className="h-3.5 w-3.5" />
                  <span>Transmit via Mail</span>
                </MagneticButton>

                {submittedNote && (
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[#2BD97C]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{submittedNote}</span>
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#1D2430] pt-6 font-mono text-[11px] text-[#5F6A78]">
          <span>GOURISANKAR OP · THRISSUR, KERALA</span>
          <span>M84 ; END_OF_PRINT — READY FOR NEXT BUILD</span>
        </footer>
      </section>
    </>
  );
};

