"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

// Shared site header: glass nav bar that hides on scroll down, the mobile
// menu, and the "Book Consultation" form. Used by every page.

const navItems = [
  ["About", "#about"],
  ["Injectables and Skin", "#injectables"],
  ["Face", "#face"],
  ["Lasers", "#lasers"],
  ["Wellness", "#wellness"],
  ["Skin", "#skin"],
  ["Medical Dermatology", "#dermat"],
  ["Regenerative Treatments", "#regen"],
];

const consultationTreatments = [
  "Skin Rejuvenation",
  "Wrinkle Reduction",
  "Exfoliating Peels",
  "Scar Reduction",
  "Micro Needling Radio Frequency (MNRF)",
  "Post-Burn Scars",
  "Migraine Treatment",
  "Undereye Hollowness",
  "Non-Invasive Rhinoplasty",
  "Skin Whitening",
  "Face Contouring",
  "High Cheek Lift",
  "Chin Contouring",
  "Thread Lift",
  "Laser Tattoo Removal",
  "Skin Tightening",
  "Hand Rejuvenation",
  "Forehead Smoothening",
  "Gummy Smile Reduction",
  "Laser Hair Reduction",
  "Brow Lift",
  "Earlobe Repair",
  "Ingrown Toe Nail Repair",
  "Ingrown Nail Repair",
];

const fieldClass =
  "mt-2 h-12 w-full rounded-2xl border border-white/20 bg-white/[0.08] px-4 text-base normal-case tracking-normal text-white outline-none placeholder:text-white/35 focus:border-[#D88ACD]";

// `linkBase` is "" on the home page (links jump to sections in place) and "/"
// on other pages (links go back to that section of the home page).
export default function SiteHeader({ linkBase = "" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [consultStatus, setConsultStatus] = useState("");
  const [navHidden, setNavHidden] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  // Hide the header while scrolling down, bring it back on any scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      setNavScrolled(y > 24);
      if (y < 120) setNavHidden(false);
      else if (delta > 6) setNavHidden(true);
      else if (delta < -6) setNavHidden(false);
      if (Math.abs(delta) > 6) lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Any link to "#consult" (e.g. the footer's Book Consultation link, or
  // "/#consult" from another page) opens the consultation form.
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash !== "#consult") return;
      setMenuOpen(false);
      setConsultOpen(true);
      // Drop the hash so the same link works again after the form is closed.
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    if (!consultOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setConsultOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [consultOpen]);

  const submitConsultation = async (event) => {
    event.preventDefault();
    if (consultSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      service: String(formData.get("service") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    if (!payload.name || !payload.phone || !payload.service) {
      setConsultStatus("Please fill all required fields.");
      return;
    }

    setConsultSubmitting(true);
    setConsultStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "We couldn't send your request. Please try again.");
      }

      form.reset();
      setConsultStatus("Thank you. Your consultation request has been sent.");
    } catch (error) {
      setConsultStatus(error.message || "We couldn't send your request. Please try again.");
    } finally {
      setConsultSubmitting(false);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-3 top-3 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:inset-x-[4%] md:top-4 ${
          navHidden && !menuOpen ? "-translate-y-[calc(100%+24px)]" : "translate-y-0"
        }`}
      >
        <div
          className={`relative flex h-[68px] items-center justify-between rounded-2xl border px-5 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-500 md:h-[80px] md:px-8 ${
            navScrolled || menuOpen
              ? "border-white/15 bg-[#280C24]/65 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)]"
              : "border-white/10 bg-[#280C24]/35"
          }`}
        >
          <a href={linkBase ? "/" : "#top"} aria-label="Dr. Geoffrey Vaz home" className="flex shrink-0 items-center">
            <img
              src="/brands/dr_geoffrey_vaz.svg"
              alt="Dr. Geoffrey Vaz"
              className="h-auto w-auto max-w-[140px] object-contain brightness-0 invert sm:max-w-[170px] md:h-[64px] md:max-w-none"
            />
          </a>

          <nav
            id="site-nav"
            className={`${
              menuOpen ? "flex" : "hidden"
            } absolute left-0 right-0 top-[calc(100%+8px)] flex-col gap-1 rounded-2xl border border-white/15 bg-[#280C24]/92 p-3 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150 min-[1400px]:static min-[1400px]:ml-auto min-[1400px]:[backdrop-filter:none] min-[1400px]:[-webkit-backdrop-filter:none] min-[1400px]:flex min-[1400px]:flex-row min-[1400px]:items-center min-[1400px]:gap-0 min-[1400px]:border-0 min-[1400px]:bg-transparent min-[1400px]:p-0 min-[1400px]:shadow-none`}
          >
            {navItems.map(([label, href]) => (
              <a
                key={href}
                href={`${linkBase}${href}`}
                onClick={() => setMenuOpen(false)}
                className="whitespace-nowrap rounded-xl px-4 py-3 font-sans text-xs uppercase tracking-widest text-white/85 transition hover:bg-white/10 hover:text-[#eaa274] min-[1400px]:rounded-xl min-[1400px]:px-2.5 min-[1400px]:py-2 min-[1400px]:text-[11px] min-[1400px]:tracking-wider 2xl:px-3"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 min-[1400px]:ml-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setConsultOpen(true);
              }}
              className="glass-accent inline-flex h-10 items-center whitespace-nowrap rounded-xl px-4 font-sans text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-[#B74DAA]/45 sm:px-5 sm:text-xs sm:tracking-widest"
            >
              <span className="sm:hidden">Book Now</span>
              <span className="hidden sm:inline">Book Consultation</span>
            </button>

            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/10 min-[1400px]:hidden"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {consultOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setConsultOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="consultation-title"
            className="relative max-h-[90svh] w-full max-w-[760px] overflow-y-auto rounded-2xl border border-white/15 bg-[#280C24]/75 backdrop-blur-2xl px-5 py-8 text-white shadow-2xl shadow-black/40 sm:px-10 sm:py-10"
          >
            <button
              type="button"
              onClick={() => setConsultOpen(false)}
              aria-label="Close consultation form"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full glass text-2xl text-white transition hover:bg-white/20"
            >
              ×
            </button>
            <div className="text-center">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#D88ACD]">Let’s connect</p>
              <h2 id="consultation-title" className="mt-3 font-zapf text-3xl sm:text-4xl">Book a <span className="text-[#D88ACD]">Consultation</span></h2>
              <p className="type-lead mx-auto mt-4 max-w-xl">Share a few details and our team will reach out to schedule your consultation.</p>
            </div>
            <form onSubmit={submitConsultation} className="mt-8 grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
              <label className="font-sans text-xs uppercase tracking-wider text-white/75">Full name <span className="text-[#D88ACD]">*</span>
                <input required name="name" autoComplete="name" maxLength={100} placeholder="Your name" className={fieldClass} />
              </label>
              <label className="font-sans text-xs uppercase tracking-wider text-white/75">Email
                <input type="email" name="email" autoComplete="email" maxLength={254} placeholder="you@example.com" className={fieldClass} />
              </label>
              <label className="font-sans text-xs uppercase tracking-wider text-white/75">Phone <span className="text-[#D88ACD]">*</span>
                <input required type="tel" name="phone" autoComplete="tel" maxLength={20} placeholder="Your phone number" className={fieldClass} />
              </label>
              <label className="font-sans text-xs uppercase tracking-wider text-white/75">Service of interest <span className="text-[#D88ACD]">*</span>
                <select required name="service" defaultValue="" className="mt-2 h-12 w-full rounded-2xl border border-white/20 bg-[#40163B] px-4 text-base normal-case tracking-normal text-white outline-none focus:border-[#D88ACD]">
                  <option value="" disabled>Select a treatment</option>
                  {consultationTreatments.map((treatment) => <option key={treatment} value={treatment}>{treatment}</option>)}
                </select>
              </label>
              <label className="font-sans text-xs uppercase tracking-wider text-white/75 sm:col-span-2">Your concern
                <textarea name="message" rows="3" maxLength={2000} placeholder="Tell us a little about what you would like to address..." className="mt-2 w-full resize-y rounded-2xl border border-white/20 bg-white/[0.08] px-4 py-3 text-base normal-case tracking-normal text-white outline-none placeholder:text-white/35 focus:border-[#D88ACD]" />
              </label>
              <div className="sm:col-span-2 sm:text-center">
                {consultStatus && <p role="status" aria-live="polite" className="mb-4 font-sans text-sm text-[#E9C1E4]">{consultStatus}</p>}
                <button type="submit" disabled={consultSubmitting} className="inline-flex h-12 w-full items-center justify-center rounded-xl glass-accent px-8 font-sans text-sm font-bold text-white transition hover:bg-[#B74DAA]/45 disabled:cursor-wait disabled:opacity-60 sm:w-auto">{consultSubmitting ? "Sending..." : "Book Consultation"} <span className="ml-3" aria-hidden="true">→</span></button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
