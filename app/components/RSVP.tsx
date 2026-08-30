"use client";

import { useState } from "react";
import Image from "next/image";
import FadeUp from "./FadeUp";

export default function RSVP() {
  const [formData, setFormData] = useState({
    name: "",
    attending: "Will Attend ✅",
    guests: "1",
  });

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();

    const phoneNumber = "917014164334";

    const message = `Hello Vaibhav & Ruchita ❤️

We would love to attend your wedding celebration!

📌 *RSVP Details:*
• *Name:* ${formData.name}
• *Attendance:* ${formData.attending}
• *Number of Guests:* ${formData.guests}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <FadeUp delay={0.35}>
      <section
        id="rsvp"
        className="relative overflow-hidden py-16 md:py-24 bg-[#FAF6F0] text-[#5C1428] select-none flex flex-col justify-center items-center"
      >
        {/* Ganesh Ji Background Image with Subtle Opacity */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/Images/ganeshji.jpg"
            alt="Ganesh Ji Background"
            fill
            priority
            className="object-cover object-center opacity-15"
          />
        </div>

        {/* Ambient Warm Golden Glow Overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] rounded-full bg-[#D4AF37]/20 blur-[140px] pointer-events-none" />

        <div className="relative z-20 mx-auto max-w-3xl px-4 md:px-6 w-full">

          {/* Container Scroll Box */}
          <div className="relative rounded-[28px] md:rounded-[40px] border border-[#7A2035]/20 bg-[#FAF6F0]/90 backdrop-blur-md p-6 sm:p-10 md:p-14 shadow-[0_15px_40px_rgba(122,32,53,0.08)]">

            {/* Corner Motifs */}
            <span className="absolute top-4 left-4 sm:top-5 sm:left-5 text-[#7A2035]/70 text-xl md:text-2xl font-serif pointer-events-none">❦</span>
            <span className="absolute top-4 right-4 sm:top-5 sm:right-5 text-[#7A2035]/70 text-xl md:text-2xl font-serif rotate-90 pointer-events-none">❦</span>
            <span className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 text-[#7A2035]/70 text-xl md:text-2xl font-serif -rotate-90 pointer-events-none">❦</span>
            <span className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 text-[#7A2035]/70 text-xl md:text-2xl font-serif rotate-180 pointer-events-none">❦</span>

            <div className="text-center">

              <span className="text-[#7A2035] text-xl tracking-[0.4em] drop-shadow-sm">✦ ❦ ✦</span>

              <p className="mt-3 uppercase tracking-[0.45em] text-xs md:text-sm text-[#7A2035] font-semibold">
                RSVP
              </p>

              <h2 className="mt-3 md:mt-4 font-serif text-3xl md:text-5xl text-[#5C1428] tracking-wide font-medium leading-tight">
                We'd Be Honoured
                <br />
                To Celebrate With You
              </h2>

              <div className="mx-auto mt-6 flex items-center justify-center gap-4">
                <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#7A2035]/50" />
                <span className="text-[#7A2035] text-xs">◆</span>
                <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#7A2035]/50" />
              </div>

              <p className="mx-auto mt-6 max-w-xl font-serif text-sm md:text-lg italic leading-relaxed text-[#5C1428]/90 font-light">
                Your presence will make our wedding celebration even more
                memorable. Kindly let us know if you'll be joining us.
              </p>

              {/* Form */}
              <form onSubmit={handleWhatsAppSend} className="mt-8 md:mt-10 text-left space-y-5 max-w-lg mx-auto">

                {/* Name */}
                <div>
                  <label className="block font-serif text-sm text-[#7A2035] font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl bg-[#FAF6F0] border border-[#7A2035]/30 px-4 py-3 font-sans text-sm text-[#5C1428] placeholder-[#5C1428]/40 focus:border-[#7A2035] focus:ring-1 focus:ring-[#7A2035] focus:outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-serif text-sm text-[#7A2035] font-medium mb-2">
                      Will you attend?
                    </label>
                    <select
                      value={formData.attending}
                      onChange={(e) => setFormData({ ...formData, attending: e.target.value })}
                      className="w-full rounded-xl bg-[#FAF6F0] border border-[#7A2035]/30 px-4 py-3 font-sans text-sm text-[#5C1428] focus:border-[#7A2035] focus:ring-1 focus:ring-[#7A2035] focus:outline-none transition-all cursor-pointer"
                    >
                      <option value="Will Attend ✅" className="bg-[#FAF6F0] text-[#5C1428]">Will Attend ✅</option>
                      <option value="Unable to Attend ❌" className="bg-[#FAF6F0] text-[#5C1428]">Unable to Attend ❌</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-serif text-sm text-[#7A2035] font-medium mb-2">
                      Number of Guests
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full rounded-xl bg-[#FAF6F0] border border-[#7A2035]/30 px-4 py-3 font-sans text-sm text-[#5C1428] focus:border-[#7A2035] focus:ring-1 focus:ring-[#7A2035] focus:outline-none transition-all cursor-pointer"
                    >
                      <option value="1" className="bg-[#FAF6F0] text-[#5C1428]">1 Guest</option>
                      <option value="2" className="bg-[#FAF6F0] text-[#5C1428]">2 Guests</option>
                      <option value="3" className="bg-[#FAF6F0] text-[#5C1428]">3 Guests</option>
                      <option value="4+" className="bg-[#FAF6F0] text-[#5C1428]">4+ Guests</option>
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    className="
                      w-full
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      rounded-full
                      bg-gradient-to-r from-[#7A2035] via-[#942943] to-[#7A2035]
                      px-8
                      py-3.5
                      font-sans
                      text-xs sm:text-sm
                      uppercase
                      tracking-widest
                      font-bold
                      text-[#FAF6F0]
                      shadow-md
                      transition-all
                      duration-300
                      hover:scale-105
                      hover:shadow-[0_10px_25px_rgba(122,32,53,0.3)]
                      active:scale-95
                      cursor-pointer
                    "
                  >
                    <span>💬</span> RSVP on WhatsApp
                  </button>
                </div>

              </form>

              {/* Couple Info */}
              <div className="mt-10 pt-6 border-t border-[#7A2035]/20">
                <p className="font-serif text-xl sm:text-2xl text-[#5C1428] font-medium tracking-wide">
                  Vaibhav & Ruchita
                </p>
                <p className="mt-1 tracking-[0.25em] uppercase text-[#7A2035] text-xs sm:text-sm font-semibold">
                  +91 70141 64334
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>
    </FadeUp>
  );
}