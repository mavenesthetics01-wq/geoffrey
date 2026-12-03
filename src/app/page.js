"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import {
  ArrowRight, ArrowLeft, ChevronLeft, ChevronRight,
} from "lucide-react";


const photos = {
  signatureLogo: "/brands/dr_geoffrey_vaz.svg",
  hero: "/images/geoffrey2.png",
  hero_mobile: "/images/geoffrey-hero-mobile.webp",
  doctor: "/images/dr-geoffrey-vaz-clinic.jpg",
  training: "/images/third.png",
  inject1: "/images/carosule.jpg",
  inject2: "/images/carosule1.jpg",
  inject3: "/images/carosule2.jpg",
  inject4: "/images/lip.png",
  inject5: "/images/naseltrip.png",
  face: "/images/fivethsection.png",
  face2: "/images/face.png",
  laser: "/images/lASERS.jpg",
  laser_mobile: "/images/lasers_mobile.png",
  wellness: "/images/wellness.png",
  skin: "/images/eight.jpg",
  dermat: "/images/medical-dermatology.jpg",
  regen: "/images/regen.png",
  model: "/images/nine.jpg",
  trainingVideo: "/videos/training.mp4",
};

const mediaLogos = [
  { src: "/brands/vogue.png", alt: "Vogue" },
  { src: "/brands/peaklife.png", alt: "PeakLife" },
  { src: "/brands/chronicle.png", alt: "Chronicle" },
  { src: "/brands/grazia.png", alt: "Grazia" },
  { src: "/brands/cosmopolitan.png", alt: "Cosmopolitan" },
  { src: "/brands/hindustan-times.png", alt: "Hindustan Times" },
  { src: "/brands/economic-times.png", alt: "Economic Times" },
  { src: "/brands/bazaar.png", alt: "Bazaar" },
  { src: "/brands/freepress.png", alt: "Free Press Journal" },
  { src: "/brands/pod.png", alt: "The Pod" },
];

// Podcast snippets with Dr Pal: YouTube Shorts, embedded on tap.
// To add a clip, add its YouTube ID (the part after /shorts/) with a title and takeaway.
const podcastSnippets = [
  { youtubeId: "CcgNu2g_JwE", title: "\u201cOzempic Face\u201d is real", takeaway: "You\u2019re losing weight, so why does your face look tired?" },
  { youtubeId: "QJx4rLkKLMA", title: "Is Anti-Ageing Real?", takeaway: "Can skin ageing actually be slowed down, or are we just selling each other expensive creams?" },
];

const clinics = [
  {
    area: "Andheri West",
    address: "Manu Apartment, A/103, JP Rd, Aram Nagar, Seven Bunglow, Andheri West, Mumbai, Maharashtra 400061",
    href: "https://share.google/kTUgrG9eSynS3Qu3W",
  },
  {
    area: "Andheri East (Marol)",
    address: "Lisa Apartment, Off Marol Maroshi Rd, near Metro Station Marol Naka, Bori Colony, Gamdevi, Marol, Andheri East, Mumbai, Maharashtra 400059",
    href: "https://share.google/edDkCjUsVXlXz2jrC",
  },
];

const injectables = [
  ["Botox & Wrinkle Relaxers", "Soften expression lines, smooth wrinkles, and achieve a naturally refreshed, youthful appearance with precision wrinkle-relaxing treatments.", photos.inject1],
  ["Facial Balancing & Jawline", "Enhance facial harmony and define the jawline with precision treatments tailored to your natural proportions for a refined, balanced appearance.", photos.inject3],
  ["Barbietox & Calf Tox", "Refine body contours with targeted muscle-relaxing treatments designed to create a more elongated, graceful silhouette and subtly slimmer calves.", photos.inject2],
  ["Lip Architecture & Contour", "Sculpt and refine the lips with precise attention to proportion, structure, contour, and symmetry for a naturally elegant result.", photos.inject4],
  ["Nasal Tip and Nasal Flare", "Refine the nasal tip and soften nasal flare with precise, minimally invasive treatments designed to enhance nasal definition while preserving natural facial harmony.", photos.inject5]
];

const biostimulators = [
  ["01", "PLLA", "Stimulates your skin's own collagen to rebuild volume gradually, for a soft, natural lift that keeps improving over weeks."],
  ["02", "CaHA", "Improves skin density, texture and resilience from within for a firmer, healthier finish."],
  ["03", "CaHA + HA", "Combines hyaluronic acid and calcium hydroxylapatite for an immediate lift and contour, with collagen stimulation that continues over time."],
  ["04", "HA", "Replenish hydration and enhance skin quality from within, improving radiance, texture, elasticity, and overall skin health for a fresh, luminous finish."],
  ["05", "PDO Threads", "PDO Thread Lift uses dissolvable threads to lift sagging skin, stimulate collagen, and restore firmer, youthful facial contours without surgery."],
  ["06", "Biofiller", "PRF Biofiller may improve fine wrinkles, thin under-eye skin, mild dark circles, and skin laxity by stimulating collagen production and tissue repair, enhancing overall skin quality and texture."],
  ["07", "PDRN", "Harness regenerative skin-repair technology to support collagen, hydration, texture, and elasticity, restoring a healthier, more youthful-looking complexion."],
];

const faceCategories = [
  {
    number: "01",
    title: "Upper Face",
    description:
      "Soften forehead lines, frown lines and the brow area, and refresh the eyes, for a relaxed, rested expression.",
  },
  {
    number: "02",
    title: "Mid Face",
    description:
      "Restore cheek support and volume and smooth the under-eye transition, for a lifted, harmonious centre of the face.",
  },
  {
    number: "03",
    title: "Lower Face",
    description:
      "Define the jawline and chin, refine the lips and soften lines around the mouth, for a balanced, elegant profile.",
  },
  {
    number: "04",
    title: "Neck",
    description:
      "Smooth neck lines and bands and improve skin firmness, for a more youthful, defined neckline.",
  },
];

const laserTreatments = [
  {
    number: "01",
    title: "PICO",
    description:
      "Harness ultra-short picosecond pulses to target pigmentation and improve skin tone, texture, and clarity with minimal downtime and precision along with tattoo removal.",
  },
  {
    number: "02",
    title: "CO2",
    description:
      "Resurface and renew the skin with precision CO₂ laser technology to improve scars, wrinkles, pigmentation, texture, and overall skin quality.",
  },
  {
    number: "03",
    title: "Blue Laser",
    description:
      "Blue laser therapy uses 405–450 nm light to target acne-causing bacteria, reduce inflammation, and treat mild-to-moderate inflammatory acne, including papules and pustules.",
  },
  {
    number: "04",
    title: "Diode",
    description:
      "Advanced laser technology for effective, long-lasting hair reduction by precisely targeting hair follicles while protecting the surrounding skin.",
  },
  {
    number: "05",
    title: "Excimer Laser",
    description:
      "The 308 nm Excimer Laser delivers targeted UVB therapy to treat vitiligo, psoriasis, alopecia areata, and localised eczema by reducing inflammation and stimulating melanocyte activity for skin repigmentation.",
  },
];

const wellnessPrograms = [
  {
    number: "01",
    title: "Physician-supervised wellness",
    description:
      "Personalized, evidence-based wellness programs guided by a physician to support healthy ageing, vitality, metabolic health, and overall well-being.",
  },
  {
    number: "02",
    title: "Weight management",
    description:
      "Personalized, physician-guided weight management focused on sustainable results, metabolic health, and long-term well-being.",
  },
  {
    number: "03",
    title: "Regenerative protocols",
    description:
      "Physician-led therapies that support the body's natural repair processes, recovery and long-term vitality.",
  },
  {
    number: "04",
    title: "Semaglutide / GLP-1 / Tirzepatide",
    description:
      "Physician-guided GLP-1 and tirzepatide therapies to support medically supervised weight management, metabolic health, and sustainable lifestyle goals.",
  },
  {
    number: "05",
    title: "NAD+ Cellular Infusions",
    description:
      "Physician-supervised cellular wellness infusions designed to support energy metabolism, cellular function, recovery, and healthy ageing.",
  },
];

const skinTreatments = [
  {
    number: "01",
    title: "IPL (Intense Pulsated Light)",
    description:
      "Harness broad-spectrum light technology to target rosacea, skin rejuvenation, pigmentation, redness, unwanted hair, and uneven skin tone for a clearer, more radiant complexion.",
  },
  {
    number: "02",
    title: "Chemical Peels",
    description:
      "Medically tailored exfoliation treatments that renew the skin, refine texture, reduce acne pigmentation, and restore a smoother, more radiant complexion.",
  },
  {
    number: "03",
    title: "Hydrafacial",
    description:
      "A multi-step skin-renewal treatment suitable for most skin types, including dull, dehydrated, congested, or uneven skin, combining deep cleansing, exfoliation, extraction, and hydration for a smoother, clearer, more radiant complexion.",
  },
  {
    number: "04",
    title: "Dermafrac",
    description:
      "A minimally invasive skin-renewal treatment combining microneedling and targeted serum infusion to improve hydration, texture, pigmentation, and overall skin radiance.",
  },
  {
    number: "05",
    title: "Microneedling Radiofrequency",
    description:
      "Microneedling Radiofrequency (MNRF) stimulates deep collagen remodeling to improve acne scars, enlarged pores, skin texture, and firmness with controlled, precise energy delivery.",
  },
  {
    number: "06",
    title: "Radio Frequency",
    description:
      "Controlled radiofrequency energy gently heats the deeper skin layers to stimulate collagen remodeling, improve firmness, and create a smoother, tighter appearance.",
  },
];

const dermatTreatments = [
  { number: "01", title: "Acne & Acne Scarring", description: "Medically led treatment that clears active breakouts, calms inflammation and refines scars for smoother skin." },
  { number: "02", title: "Pigmentation & Melasma", description: "Targeted protocols that even out skin tone and address stubborn pigmentation safely, for every skin type." },
  { number: "03", title: "Hair & Scalp", description: "Diagnosis-led care for hair fall, thinning and scalp conditions, built around the root cause rather than a quick fix." },
  { number: "04", title: "Eczema, Psoriasis & Vitiligo", description: "Evidence-based care for chronic skin conditions, including targeted Excimer phototherapy." },
  { number: "05", title: "Dermatosurgeries", description: "Minor surgical procedures for selected skin, nail, and related dermatological concerns. Procedures are performed following clinical assessment and with appropriate surgical planning." },
];

const regenTreatments = [
  { number: "01", title: "PRP Facial", description: "Uses your own platelet-rich plasma to stimulate renewal, improve texture and restore natural radiance." },
  { number: "02", title: "PRP Hair Therapy", description: "Supports follicle health and hair density using your body's own growth factors." },
  { number: "03", title: "Exosome Therapy", description: "Advanced cell-signalling treatment that supports repair, healing and overall skin quality." },
  { number: "04", title: "PDRN & Polynucleotides", description: "Regenerative skin repair that improves hydration, elasticity and texture for a healthier-looking complexion." },
];



export default function HomePage() {
  // const [formSent, setFormSent] = useState(false);
  const trackRef = useRef(null);
  const [openAccordion, setOpenAccordion] = useState(null);
  const [openFaceAccordion, setOpenFaceAccordion] = useState(null);
  const [openLaserAccordion, setOpenLaserAccordion] = useState(null);
  const [openWellnessAccordion, setOpenWellnessAccordion] = useState(null);
  const [openSkinAccordion, setOpenSkinAccordion] = useState(null);
  const [openDermatAccordion, setOpenDermatAccordion] = useState(null);
  const [openRegenAccordion, setOpenRegenAccordion] = useState(null);
  const [playingSnippet, setPlayingSnippet] = useState(null);
  const podcastTrackRef = useRef(null);

  const moveCarousel = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * trackRef.current.clientWidth * 0.8, behavior: "smooth" });
  };

  function TrainingVideo() {
    const videoRef = useRef(null);
    const sectionRef = useRef(null);

    useEffect(() => {
      const section = sectionRef.current;
      const video = videoRef.current;

      if (!section || !video) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        },
        {
          threshold: 0.15,
        }
      );

      observer.observe(section);

      return () => {
        observer.disconnect();
      };
    }, []);

    return (
      <div
        ref={sectionRef}
        className="group relative mx-auto aspect-[2/1] w-full max-w-[1360px] overflow-hidden rounded-2xl bg-black"
      >
        <video
          ref={videoRef}
          src={photos.trainingVideo}
          poster={photos.training}
          muted
          playsInline
          preload="auto"
          loop
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[#03091b]/25 transition-opacity duration-500 group-hover:bg-[#03091b]/10" />
      </div>
    );
  }

  return (
    <main id="top" className="relative w-full min-h-screen overflow-x-hidden bg-[#03091b] text-[#f6f2f5]">
      <SiteHeader />



     
{/* Hero */}

<section className="relative isolate flex aspect-[4/5] w-full flex-col overflow-hidden bg-[radial-gradient(ellipse_at_72%_48%,#50133f_0%,#260b26_43%,#170818_100%)] md:aspect-auto md:h-screen md:min-h-[720px] md:flex-row md:items-center md:px-[8%] md:pt-[88px]">

  {/* Mobile background image: 4:5 banner, cropped from the top so the face stays in view */}
  <div className="absolute inset-0 -z-20 md:hidden">
    <img src={photos.hero_mobile} alt="" aria-hidden="true" fetchPriority="high" width={1080} height={1620} className="h-full w-full object-cover object-top" />
  </div>

  {/* Mobile image overlay: darkens the lower part so the name stays readable */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 via-45% to-transparent md:hidden" />

  {/* Existing desktop background */}
  <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[#120414]/20 to-transparent md:block" />

  {/* Content */}
  <div className="relative z-20 flex h-full w-full flex-col justify-end px-6 pb-7 pt-24 md:h-auto md:min-h-0 md:w-[65%] md:translate-y-[-8px] md:px-0 md:py-0">

    {/* Main heading */}
    <div className="relative">
      <div className="relative">
        <h1 className="relative z-10 whitespace-nowrap font-zapf text-[clamp(34px,14vw,82px)] font-medium uppercase leading-[0.95] tracking-normal text-white md:text-[131px] md:leading-[124px]">
          GEOFFREY
        </h1>

        <span className="absolute left-[62%] top-[65%] z-0 whitespace-nowrap bg-gradient-to-b from-[#B74DAA] to-[#E9C1E4] bg-clip-text font-zapf text-[clamp(45px,10vw,68px)] font-medium uppercase leading-[1.13] tracking-normal text-white md:left-[64%] md:top-[62%] md:text-[clamp(42px,7.16vw,110px)] md:text-transparent 3xl:left-[55%] 4xl:left-[49%]">
          VAZ
        </span>
      </div>
    </div>

    {/* Subtitle */}
    <div className="relative z-10 mt-6 md:mt-10">
      <h2 className="bg-gradient-to-b from-[#B74DAA] to-[#E9C1E4] bg-clip-text font-zapf text-[clamp(24px,6vw,44px)] leading-[1.15] text-transparent md:text-4xl md:leading-[1.25] lg:text-[3rem]">
        MD Dermatologist
        <br />
        &amp; Medical Aesthetics Expert
      </h2>

      {/* Experience */}
      <div className="mt-4 space-y-1 font-sans text-[16px] font-bold uppercase tracking-wider text-white sm:text-lg md:mt-6 md:text-base">
        <p>
          20 Years <span className="text-[9px] font-medium sm:text-sm">of Experience</span>
        </p>
        <p>
          <span className="text-[9px] font-medium sm:text-sm">Trainer to</span> 500+ Doctors
        </p>
      </div>

    </div>
  </div>

  {/* Desktop doctor image — unchanged */}
  <div className="pointer-events-none absolute bottom-0 right-[18%] z-10 hidden h-[47%] w-[55%] items-end justify-center md:flex">
    <picture className="relative h-full w-full">
      <img src={photos.hero} alt="Dr. Geoffrey Vaz" fetchPriority="high" className="h-full w-full origin-bottom scale-[2] object-contain object-bottom drop-shadow-2xl" />
    </picture>
  </div>


</section>


<section aria-labelledby="media-title" className="w-full overflow-hidden bg-[#03091b] pb-4 pt-12 md:pt-20">
  <div className="mx-auto mb-8 max-w-4xl px-6 text-center md:mb-12">
    <h2 id="media-title" className="type-statement">
      Quoted by India&rsquo;s leading publications on skin trends, treatment myths and what actually works.
    </h2>
    <p className="type-lead mx-auto mt-4 max-w-2xl">
      The media turns to him for a straight answer that separates trend from science.
    </p>
  </div>
  <div className="flex w-max items-center animate-media-scroll">
    {[...mediaLogos, ...mediaLogos].map((logo, index) => (
      <div
        key={`${logo.alt}-${index}`}
        className="flex h-[55px] min-w-[190px] shrink-0 items-center justify-center px-5 md:min-w-[220px] md:px-6 md:h-[75px]"
      >
        <img
          src={logo.src}
          alt={logo.alt}
          className={`block max-h-[58px] max-w-[185px] w-auto h-auto object-contain brightness-0 invert ${
            ["Cosmopolitan", "Free Press Journal", "The Pod"].includes(logo.alt)
              ? "scale-[1.35]"
              : ""
          }`}
        />
      </div>
    ))}
  </div>
  <div className="mt-8 flex justify-center px-6 md:mt-12">
    <Link
      href="/media"
      className="group inline-flex h-12 items-center gap-3 rounded-xl glass-soft px-7 font-sans text-xs font-bold uppercase tracking-widest text-white transition hover:border-[#E9C1E4]/45 hover:bg-white/10 md:text-sm"
    >
      Read the Media Features
      <ArrowRight size={18} aria-hidden="true" className="transition group-hover:translate-x-1" />
    </Link>
  </div>
</section>



<section id="about" className="scroll-mt-[96px] mt-[1px] mb-[10px] grid w-full bg-[#03091b] grid-cols-1 gap-4 p-[20px] lg:mt-[40px] lg:mb-[10px] lg:grid-cols-[637px_1fr] lg:gap-0 lg:px-0 lg:py-0 md:scroll-mt-[108px]">
  {/* ================= LEFT IMAGE ================= */}
  <div
    className="
      relative
      h-[350px]
      w-full
      overflow-hidden
      rounded-2xl
      lg:rounded-none
      lg:rounded-r-2xl

      lg:h-auto
      lg:min-h-[708px]
      lg:w-[637px]
    "
  >
    <img
      src={photos.doctor}
      alt="Dr. Geoffrey Vaz at Maven Esthetics, Specialised Skin & Hair Clinic"
      loading="lazy"
      className="
        block
        h-full
        w-full
        object-cover
        object-center
      "
    />
  </div>

  {/* ================= RIGHT CONTENT ================= */}
  <div
    className="
      flex
      w-full
      flex-col
      justify-between

      px-0
      py-0

      lg:min-h-[708px]
      lg:px-[7%]
      lg:py-[3%]
    "
  >
    {/* ================= TOP CONTENT ================= */}
    <div>
      {/* Heading */}
      <h2
        className="type-h2"
      >
        Precision &amp; Subtlety
      </h2>

      {/* Quote */}
      <blockquote
        className="type-lead mt-5 border-l-2 border-[#eaa274] rounded-r-xl bg-white/[0.06] px-7 py-4 md:py-4 md:mt-8"
      >

        “Precision is my discipline, and subtlety is my signature.
        I want you to look like yourself, at your best.”
      </blockquote>

      {/* Bio */}
      <div className="type-body mt-5 space-y-4 md:mt-8">
        <p>
          Patients come to Dr Geoffrey Vaz for honest advice. He would rather do one right treatment than five popular ones, and he looks past the symptom to its cause: hormonal, metabolic or lifestyle. That is why his results look natural, not done.
        </p>
        <p>
          His work spans medical dermatology, including complex conditions like eczema and psoriasis, as well as facial aesthetics, advanced skin treatments and hair restoration. He trained under Dr George Oomen and Dr S. S. Trasi, and was mentored by injectable specialists Dr Tom Van Eijk, Dr Arthur Swift, Dr Woffles Wu and Dr Mauricio de Maio.
        </p>
        <p>
          He is a trusted skin and hair doctor for Femina Miss India, Miss Diva and Mr. India contestants, and has supported winners at Miss World, Miss Supranational, Miss Cosmoworld and Mr. World.
        </p>
        <p>
          Before medicine, he was a footballer and athlete. The discipline stayed with him.
        </p>
        <p>
          He serves underserved communities through R.K. Mission, Prerna Healthcare and the Ministry of Prisons, and takes part in clinical trials.
        </p>
        <p>
          For Dr Vaz, dermatology starts with the person, not the condition.
        </p>
      </div>
    </div>

    {/* ================= SIGNATURE ================= */}
    <div
      className="
        mt-6
        text-left

        lg:mt-8
        lg:text-right
        md:mt-10
    "
    >
      <p
        className="
          font-zapf
          leading-tight
          text-[clamp(20px,3vw,28px)]
          text-[#eaa274]
          md:text-[28px]
        "
      >
        <span className="mr-2">—</span>
        Geoffrey Vaz, M.D.
      </p>

      <p
        className="type-label mt-1"
      >
        MD Dermatologist · Facial Aesthetics Expert · National and International Trainer for Aesthetic Injectables
      </p>
    </div>
  </div>
</section>



{/* Training With Doctor Section */}

<section
  id="training"
  className="w-full bg-[#03091b] px-6 pb-16 pt-10 md:px-[7.5%] md:pb-20 md:pt-30"
>
  {/* Section Heading */}
  <div className="mx-auto mb-9 w-full max-w-[1360px] text-center">
    <h2 className="type-h2">
      The Doctor Doctors Learn From
    </h2>

    <p className="type-lead mt-5">
      Other doctors call Dr Vaz when a case is complex or needs a second opinion. A national and international trainer, he has taught more than 500 doctors across 150+ workshops, training them to be correct, not just confident.
    </p>
    <p className="type-lead mt-4">
      To teach a technique, you have to master it, down to the why behind every step. That&rsquo;s the standard he brings to every patient.
    </p>
  </div>

  {/* Training Video */}
  <TrainingVideo />
</section>

{/* Podcast Section */}

<section
  id="podcast"
  className="w-full bg-[#03091b] px-6 pb-6 pt-10 md:px-[7.5%] md:pb-10 md:pt-20"
>
  <div className="mx-auto w-full max-w-[1360px] xl:grid xl:grid-cols-[1.1fr_1fr] xl:gap-x-16">
    <div className="mx-auto max-w-[1000px] text-center xl:col-span-2 xl:row-start-1 xl:mx-0 xl:max-w-[1040px] xl:text-left">
      <h2 className="type-h2 lg:whitespace-nowrap">In Conversation with Dr Pal</h2>
      <p className="type-lead mt-5">
        Dr Pal Manickam is an American board-certified gastroenterologist and host of <em>Gut Feeling with Dr. Pal</em>, followed by over 6 million people for science-led conversations on gut health and holistic wellness.
      </p>
    </div>

    <figure className="relative mt-8 xl:col-start-2 xl:row-start-2 xl:mt-10">
      <img
        src="/images/podcast-dr-pal.jpg"
        alt="Dr Pal Manickam and Dr Geoffrey Vaz at the Gut Feeling with Dr. Pal podcast set"
        loading="lazy"
        className="mx-auto aspect-square w-full max-w-[560px] rounded-2xl object-cover object-[50%_25%] xl:absolute xl:inset-0 xl:aspect-auto xl:h-full xl:max-w-none"
      />
    </figure>

    <div className="xl:col-start-1 xl:row-start-2">
    <div className="mt-8 flex items-center justify-between md:hidden">
      <p className="type-label">Snippets · swipe</p>
    </div>

    <div
      ref={podcastTrackRef}
      className="-mx-6 mt-3 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 md:scroll-px-0 [scrollbar-width:none] md:mx-0 md:mt-10 md:justify-center md:gap-5 md:px-0 xl:justify-start [&::-webkit-scrollbar]:hidden"
    >
      {podcastSnippets.map((snippet, index) => (
        <article
          key={index}
          className="relative aspect-[9/16] w-[68vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#1a1030] md:w-[calc((100%-20px)/2)] md:max-w-[320px] xl:max-w-none"
        >
          {playingSnippet === index ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${snippet.youtubeId}?autoplay=1&playsinline=1&rel=0`}
              title={snippet.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <>
              <img src={`https://i.ytimg.com/vi/${snippet.youtubeId}/oardefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent from-45% to-[#03091b]/80" />
              <button
                type="button"
                onClick={() => setPlayingSnippet(index)}
                aria-label={`Play: ${snippet.title}`}
                className="glass-accent absolute left-1/2 top-[40%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition hover:scale-105 md:h-16 md:w-16"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="#fff" /></svg>
              </button>
              <div className="glass absolute inset-x-2.5 bottom-2.5 rounded-xl bg-[#292039]/45 p-3.5 md:inset-x-3 md:bottom-3 md:p-5 md:min-h-[178px]">
                <h3 className="type-h3">{snippet.title}</h3>
                <p className="type-body mt-1.5">{snippet.takeaway}</p>
              </div>
            </>
          )}
        </article>
      ))}
    </div>

    <div className="mt-8 flex justify-center md:mt-10 xl:justify-start">
      <a
        href="https://youtu.be/K2aRobcv0iw"
        target="_blank"
        rel="noopener noreferrer"
        className="glass-soft type-label inline-flex min-h-12 items-center gap-3 rounded-xl px-6 text-white! transition hover:bg-white/15 md:px-7"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#eaa274" strokeWidth="1.6" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="M10 9v6l5-3z" fill="#eaa274" stroke="none" /></svg>
        <span className="sm:hidden">Watch the full episode</span>
        <span className="hidden sm:inline">Watch the full 65-minute episode</span>
      </a>
    </div>


    {podcastSnippets.length > 2 && (
      <div className="mt-6 hidden justify-end gap-2.5 md:flex">
        <button
          type="button"
          aria-label="Previous snippets"
          onClick={() => podcastTrackRef.current?.scrollBy({ left: -podcastTrackRef.current.clientWidth, behavior: "smooth" })}
          className="glass-soft flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:bg-white/15"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next snippets"
          onClick={() => podcastTrackRef.current?.scrollBy({ left: podcastTrackRef.current.clientWidth, behavior: "smooth" })}
          className="glass-accent flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:scale-105"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    )}
    </div>
  </div>
</section>

<section className="w-full bg-[#03091b] px-6 pt-10 md:px-[7.5%] md:pt-20">
  <div className="mx-auto w-full max-w-[1360px] text-center">
    <h2 className="type-h2 lg:whitespace-nowrap lg:text-[clamp(28px,2.9vw,46px)]!">
      Aesthetic medicine should start with medicine
    </h2>
    <p className="type-lead mt-5">
      A diagnosis first, a treatment only when your skin needs it, and results planned to last for years.
    </p>
  </div>
</section>

<section
  id="injectables"
  className="scroll-mt-[96px] w-full overflow-hidden bg-[#03091b] py-7 md:py-20 md:pl-[8%] md:scroll-mt-[108px]"
>

  <div className="mb-8 flex items-center justify-between pl-6 pr-6 md:mb-14">
    <h2 className="type-h2">
      Injectables
    </h2>

  <div className="md:pl-[8%] md:pr-[8%]">
    <div className="flex shrink-0 gap-3">
      <button
        onClick={() => moveCarousel(-1)}
        aria-label="Previous treatments"
        className="glass grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/20 hover:text-[#eaa274] md:h-14 md:w-14"
      >
        <ArrowLeft />
      </button>

      <button
        onClick={() => moveCarousel(1)}
        aria-label="Next treatments"
        className="glass grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/20 hover:text-[#eaa274] md:h-14 md:w-14"
      >
        <ArrowRight />
      </button>
    </div>
    </div>
  </div>

  <div
    ref={trackRef}
    className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pl-6 pr-0 pb-4 md:gap-7 md:pl-[7%] md:pr-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
  >
    {injectables.map(
      ([title, description, image]) => (
        <article
          key={title}
          className="group relative h-[350px] w-[90vw] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#11172b] sm:w-[65vw] md:h-[400px] md:w-[390px]"
        >
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />

          <div className="glass absolute inset-x-3 bottom-3 z-10 flex flex-col rounded-xl bg-[#292039]/45 p-4 md:h-[185px] md:p-5">
            <h3 className="type-h3 mb-2 md:mb-3">
              {title}
            </h3>

            <p className="type-body">
              {description}
            </p>
          </div>
        </article>
      )
    )}
  </div>
</section>


<section className="relative isolate w-full overflow-hidden bg-[#050b20] md:min-h-[100svh]">
  {/* Desktop background */}
  <div
    aria-hidden="true"
    className="absolute inset-0 -z-10 hidden bg-center bg-no-repeat md:block"
    style={{ backgroundImage: `url(${photos.face})` }}
  />

  {/* Mobile photo, cropped to her face */}
  <div className="relative h-[360px] w-full overflow-hidden md:hidden">
    <img
      src={photos.face}
      alt="Woman with smooth, radiant skin"
      loading="lazy"
      className="h-full w-full object-cover object-[3%_center]"
    />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050b20] to-transparent" />
  </div>

  {/* Content layered over the full-width background image */}
  <div className="relative z-10 flex w-full items-center md:min-h-[100svh]">
    <div className="ml-auto w-full px-6 py-10 sm:px-10 md:w-[66%] md:py-12 md:pl-0 md:pr-[7.5%]">

      <h2 className="type-h2">
        Skin That Feels Like You Again
      </h2>

      <p className="type-lead mt-5 max-w-[1000px]">
        Not just another filler. Biostimulatory aesthetic injectables help
        stimulate your own natural collagen production to smooth facial
        wrinkles and improve skin tightness, revealing a refreshed-looking you.
      </p>


      {/* Mobile Accordion */}
      <div className="my-7 block md:hidden">
        {biostimulators.map(([number, title, description]) => {
          const isOpen = openSkinAccordion === number;

          return (
            <article
              key={number}
              className="glass-soft mb-2 overflow-hidden rounded-xl last:mb-0"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenSkinAccordion(isOpen ? null : number)
                }
                className="flex w-full items-center justify-between px-5 py-5 text-left"
              >
                <div className="flex items-center gap-4">
                  <span className="font-sans text-sm font-semibold text-[#eaa274]">
                    {number}
                  </span>

                  <h3 className="type-h3">
                    {title}
                  </h3>
                </div>

                <span
                  className={`text-2xl font-light text-[#eaa274] transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="type-body px-5 pb-5">
                    {description}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Desktop / Tablet Grid */}
      <div className="my-7 hidden grid-cols-1 gap-4 sm:grid-cols-2 md:grid lg:grid-cols-3">
        {biostimulators.map(([number, title, description]) => (
          <article
            key={number}
            className="glass flex min-h-[190px] flex-col rounded-2xl p-5 md:min-h-[210px]"
          >
            <h3 className="type-h3 mb-2">
              {title}
            </h3>

            <p className="type-body">
              {description}
            </p>
          </article>
        ))}
      </div>

    </div>
  </div>
</section>

<section id="face" className="scroll-mt-[96px] md:scroll-mt-[108px] w-full bg-[#03091b] px-6 py-10 text-[#e5e1e9] sm:px-10 md:px-[7.5%] md:py-24">
  <div className="mx-auto grid w-full max-w-[1600px] items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-[5vw]">

    {/* ================= MOBILE ================= */}
    <div className="w-full md:hidden">
      <h2 className="type-h2 mb-4">
        Face
      </h2>

      <p className="type-lead max-w-[760px]">
        From the brow to the neckline, precise treatments that lift, define and refresh while keeping you looking like yourself.
      </p>

      {/* Face Image */}
      <div className="relative mt-7 w-full overflow-hidden rounded-2xl border border-white/20">
        <img
          src={photos.face2}
          alt="Face aesthetic treatment"
          loading="lazy"
          className="h-[420px] w-full object-cover object-center"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#03091b] via-[#03091b]/70 to-transparent" />
      </div>

      {/* Mobile Accordion */}
      <div className="mt-8">
        {faceCategories.map(({ number, title, description }) => {
          const isOpen = openFaceAccordion === number;

          return (
            <article key={number} className="glass-soft mb-2 overflow-hidden rounded-xl last:mb-0">
              <button
                type="button"
                onClick={() => setOpenFaceAccordion(isOpen ? null : number)}
                className="flex w-full items-center justify-between px-5 py-5 text-left"
              >
                <div className="flex items-center gap-4">
                  <span className="font-sans text-sm font-semibold text-[#eaa274]">
                    {number}
                  </span>

                  <h3 className="type-h3">
                    {title}
                  </h3>
                </div>

                <span className={`text-2xl font-light text-[#eaa274] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>

              <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="type-body px-5 pb-5">
                    {description}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>

    {/* ================= DESKTOP / TABLET ================= */}
    <div className="hidden w-full md:block">
      <h2 className="type-h2 mb-8">
        Face
      </h2>

      <p className="type-lead max-w-[760px]">
        From the brow to the neckline, precise treatments that lift, define and refresh while keeping you looking like yourself.
      </p>

      <div className="mt-9 space-y-7">
        {faceCategories.map(({ title, description }) => (
          <div key={title}>
            <h3 className="type-h3">
              {title}
            </h3>

            <p className="type-body mt-2 max-w-[760px]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* ================= DESKTOP IMAGE ================= */}
    <div className="relative hidden w-full overflow-hidden rounded-2xl border border-white/20 aspect-square lg:aspect-[1.02/1] md:block">
      <img
        src={photos.face2}
        alt="Face aesthetic treatment"
        loading="lazy"
        className="h-full w-full object-cover object-center"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#03091b] via-[#03091b]/70 to-transparent" />
    </div>

  </div>
</section>

<section
  id="lasers"
  className="
    scroll-mt-[96px]
    relative
    isolate
    min-h-[560px]
    w-full
    overflow-hidden
    bg-[#03091b]
    px-6
    py-14
    text-[#e0dce5]

    md:min-h-[620px]
    md:px-[7.5%]
    md:py-16
    md:scroll-mt-[108px]
  "
>
  {/* ================= BACKGROUND IMAGE ================= */}
  <div className="absolute inset-0 -z-20">
    <picture className="block h-full w-full">
      <source media="(max-width: 767px)" srcSet={photos.laser_mobile} />
      <img
        src={photos.laser}
        alt="Laser treatment"
        className="h-full w-full object-cover object-center"
        loading="lazy"
      />
    </picture>
  </div>

  {/* Dark Overlay */}
  <div
    className="
      absolute
      inset-0
      -z-10
      bg-[#03091b]/55
    "
  />

  {/* Gradient Overlay */}
  <div
    className="
      absolute
      inset-0
      -z-10
      bg-gradient-to-r
      from-[#03091b]/65
      via-[#03091b]/40
      to-[#03091b]/50
    "
  />

  {/* ================= MOBILE CONTENT ================= */}
  <div className="relative z-10 block md:hidden">

    {/* RIGHT CONTENT MOVED TO TOP */}
    <div>
      <h2 className="type-h2">
        Lasers
      </h2>

      <p className="type-lead mt-6 max-w-[700px]">
        Advanced laser technology that treats pigmentation, scars,
        hair and chronic skin conditions with precision and minimal
        downtime.
      </p>
    </div>

    {/* MOBILE ACCORDION */}
    <div className="mt-8">
      {laserTreatments.map(({ number, title, description }) => {
        const isOpen = openLaserAccordion === number;

        return (
          <article
            key={number}
            className="glass mb-2 overflow-hidden rounded-xl last:mb-0"
          >
            {/* Accordion Header */}
            <button
              type="button"
              onClick={() =>
                setOpenLaserAccordion(isOpen ? null : number)
              }
              className="flex w-full items-center justify-between px-5 py-5 text-left"
            >
              <div className="flex items-center gap-4">
                <span className="font-sans text-sm font-semibold text-[#eaa274]">
                  {number}
                </span>

                <h3 className="type-h3">
                  {title}
                </h3>
              </div>

              {/* Plus / Close */}
              <span
                className={`text-2xl font-light text-[#eaa274] transition-transform duration-300 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>

            {/* Accordion Content */}
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="type-body px-5 pb-5">
                  {description}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  </div>

  {/* ================= DESKTOP / TABLET ================= */}
  <div
    className="
      relative
      z-10
      mx-auto
      hidden
      w-full
      max-w-[1600px]
      items-start
      gap-10

      md:grid
      lg:grid-cols-[1.05fr_1fr]
      lg:gap-[5vw]
    "
  >
    {/* LEFT - LASER TREATMENTS */}
    <div
      className="
        grid
        grid-cols-1
        gap-4
        sm:grid-cols-2
      "
    >
      {laserTreatments.map(({ title, description }) => (
        <div key={title} className="glass rounded-2xl p-6">
          <h3 className="type-h3">
            {title}
          </h3>

          <p className="type-body mt-3">
            {description}
          </p>
        </div>
      ))}
    </div>

    {/* RIGHT - LASERS */}
    <div className="pt-2 lg:pt-8">
      <h2 className="type-h2">
        Lasers
      </h2>

      <p className="type-lead mt-7 max-w-[700px]">
        Advanced laser technology that treats pigmentation, scars,
        hair and chronic skin conditions with precision and minimal
        downtime.
      </p>
    </div>
  </div>
</section>


{/* Wellness */}


<section
  id="wellness"
  className="
    scroll-mt-[96px]
    w-full
    bg-[#03091b]
    px-6
    py-14
    text-[#e5e1e9]
    sm:px-10
    md:min-h-[850px]
    md:px-[7.5%]
    md:py-24
    md:scroll-mt-[108px]
  "
>
  <div
    className="
      mx-auto
      grid
      max-w-[1600px]
      items-center
      gap-12
      md:grid-cols-[1.05fr_1fr]
      md:gap-[5vw]
    "
  >
    {/* ================= MOBILE CONTENT ================= */}
    <div className="w-full md:hidden">

      {/* Wellness Heading */}
      <h2
        className="type-h2"
      >
        Wellness
      </h2>

      {/* Wellness Image - Between Heading and Accordion */}
      <div className="relative mt-7 w-full overflow-hidden rounded-2xl">
        <img
          src={photos.wellness}
          alt="Wellness treatment"
          loading="lazy"
          className="h-[420px] w-full object-cover object-center"
        />
      </div>

      {/* Mobile Accordion */}
      <div className="mt-8">
        {wellnessPrograms.map(
          ({ number, title, description }) => {
            const isOpen =
              openWellnessAccordion === number;

            return (
              <article
                key={number}
                className="glass-soft mb-2 overflow-hidden rounded-xl last:mb-0"
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() =>
                    setOpenWellnessAccordion(
                      isOpen ? null : number
                    )
                  }
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    px-5
                    py-5
                    text-left
                  "
                >
                  <div className="flex items-center gap-4">
                    <span className="font-sans text-sm font-semibold text-[#eaa274]">
                      {number}
                    </span>

                    <h3
                      className="type-h3"
                    >
                      {title}
                    </h3>
                  </div>

                  <span
                    className={`
                      text-2xl
                      font-light
                      text-[#eaa274]
                      transition-transform
                      duration-300
                      ${isOpen ? "rotate-45" : ""}
                    `}
                  >
                    +
                  </span>
                </button>

                {/* Accordion Content */}
                <div
                  className={`
                    grid
                    transition-all
                    duration-300
                    ease-in-out
                    ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }
                  `}
                >
                  <div className="overflow-hidden">
                    <p
                      className="type-body px-5 pb-5"
                    >
                      {description}
                    </p>
                  </div>
                </div>
              </article>
            );
          }
        )}
      </div>
    </div>

    {/* ================= DESKTOP / TABLET ================= */}
    <div className="hidden w-full md:block">

      {/* Desktop content */}
      <h2
        className="type-h2"
      >
        Wellness
      </h2>

      <div className="mt-12 space-y-7">
        {wellnessPrograms.map(({ title, description }) => (
          <div key={title}>
            <h3
              className="type-h3"
            >
              {title}
            </h3>

            <p
              className="type-body mt-2 max-w-[700px]"
            >
              {description}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* ================= DESKTOP / TABLET IMAGE ================= */}
    <div
      className="
        relative
        hidden
        w-full
        overflow-hidden
        rounded-2xl
        md:block
        md:h-[588px]
      "
    >
      <img
        src={photos.wellness}
        alt="Wellness treatment"
        loading="lazy"
        className="h-full w-full object-cover object-center"
      />
    </div>
  </div>
</section>


<section id="skin" className="scroll-mt-[96px] relative isolate h-auto min-h-[850px] w-full overflow-hidden bg-[#03091b] px-6 py-16 sm:px-10 md:min-h-[870px] md:px-[7.5%] md:py-[105px] md:scroll-mt-[108px]">

  {/* ================= BACKGROUND IMAGE ================= */}
  <div className="absolute inset-0 -z-20">
    <img src={photos.skin} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center" />
  </div>

  {/* ================= DARK OVERLAY ================= */}
  <div className="absolute inset-0 -z-10 bg-[#03091b]/80" />

  {/* ================= CONTENT ================= */}
  <div className="relative z-10 mx-auto flex h-full w-full max-w-[1240px] flex-col">

    {/* ================= SKIN HEADING ================= */}
    <div className="w-full text-center">
      <h2 className="type-h2">
        Skin
      </h2>

      <p className="type-lead mx-auto mt-7 max-w-[800px]">
        Advanced, physician-led treatments that improve texture, clarity and firmness, so your
        <br className="hidden md:block" />
        skin looks healthy and feels like you.
      </p>
    </div>

    {/* ================= MOBILE ACCORDION ================= */}
    <div className="mx-auto mt-10 block w-full md:hidden">
      {skinTreatments.map(({ number, title, description }) => {
        const isOpen = openAccordion === number;

        return (
          <article key={number} className="glass mb-2 overflow-hidden rounded-xl last:mb-0">

            <button
              type="button"
              onClick={() => setOpenAccordion(isOpen ? null : number)}
              className="flex w-full items-center justify-between px-5 py-5 text-left"
            >
              <div className="flex items-center gap-4">
                <span className="font-sans text-sm font-semibold text-[#eaa274]">
                  {number}
                </span>

                <h3 className="type-h3">
                  {title}
                </h3>
              </div>

              <span className={`ml-3 shrink-0 text-2xl font-light text-[#eaa274] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                +
              </span>
            </button>

            <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="type-body px-5 pb-5">
                  {description}
                </p>
              </div>
            </div>

          </article>
        );
      })}
    </div>

    {/* ================= DESKTOP / TABLET GRID ================= */}
    <div className="mx-auto mt-[50px] hidden w-full max-w-[1240px] grid-cols-1 gap-5 sm:grid-cols-2 md:mt-[50px] md:grid lg:grid-cols-3">

      {skinTreatments.map(({ title, description }) => (
        <div key={title} className="glass rounded-2xl p-6">
          <h3 className="type-h3">
            {title}
          </h3>

          <p className="type-body mt-3 max-w-[530px]">
            {description}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>

<section id="dermat" className="scroll-mt-[96px] w-full bg-[#03091b] px-6 py-14 text-[#e5e1e9] sm:px-10 md:min-h-[850px] md:px-[7.5%] md:py-24 md:scroll-mt-[108px]">
  <div className="mx-auto grid max-w-[1600px] items-center gap-12 md:grid-cols-[1.05fr_1fr] md:gap-[5vw]">
    <div className="w-full md:hidden">
      <h2 className="type-h2">Medical Dermatology</h2>

      <div className="relative mt-7 w-full overflow-hidden rounded-2xl">
        <img src={photos.dermat} alt="Close-up of melasma pigmentation on the cheek" loading="lazy" className="h-[420px] w-full object-cover object-center" />
      </div>

      <div className="mt-8">
        {dermatTreatments.map(({ number, title, description }) => {
          const isOpen = openDermatAccordion === number;

          return (
            <article key={number} className="glass-soft mb-2 overflow-hidden rounded-xl last:mb-0">
              <button type="button" onClick={() => setOpenDermatAccordion(isOpen ? null : number)} className="flex w-full items-center justify-between px-5 py-5 text-left">
                <div className="flex items-center gap-4">
                  <span className="font-sans text-sm font-semibold text-[#eaa274]">{number}</span>
                  <h3 className="type-h3">{title}</h3>
                </div>
                <span className={`ml-3 shrink-0 text-2xl font-light text-[#eaa274] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>

              <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="type-body px-5 pb-5">{description}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>

    <div className="hidden w-full md:block">
      <h2 className="type-h2">Medical Dermatology</h2>

      <div className="mt-12 space-y-7">
        {dermatTreatments.map(({ title, description }) => (
          <div key={title}>
            <h3 className="type-h3">{title}</h3>
            <p className="type-body mt-2 max-w-[700px]">{description}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="relative hidden h-[360px] w-full overflow-hidden rounded-2xl sm:h-[450px] md:block md:h-[574px]">
      <img src={photos.dermat} alt="Close-up of melasma pigmentation on the cheek" loading="lazy" className="h-full w-full object-cover object-center" />
    </div>
  </div>
</section>

<section id="regen" className="scroll-mt-[96px] w-full bg-[#03091b] px-6 py-14 text-[#e5e1e9] sm:px-10 md:min-h-[850px] md:px-[7.5%] md:py-24 md:scroll-mt-[108px]">
  <div className="mx-auto grid max-w-[1600px] items-center gap-12 md:grid-cols-[1fr_1.05fr] md:gap-[5vw]">
    <div className="w-full md:hidden">
      <h2 className="type-h2">Regenerative Treatments</h2>
      <div className="relative mt-7 w-full overflow-hidden rounded-2xl"><img src={photos.regen} alt="Regenerative treatment" loading="lazy" className="h-[420px] w-full object-cover object-center" /></div>
      <div className="mt-8">
        {regenTreatments.map(({ number, title, description }) => {
          const isOpen = openRegenAccordion === number;
          return <article key={number} className="glass-soft mb-2 overflow-hidden rounded-xl last:mb-0"><button type="button" onClick={() => setOpenRegenAccordion(isOpen ? null : number)} className="flex w-full items-center justify-between px-5 py-5 text-left"><div className="flex items-center gap-4"><span className="font-sans text-sm font-semibold text-[#eaa274]">{number}</span><h3 className="type-h3">{title}</h3></div><span className={`ml-3 shrink-0 text-2xl font-light text-[#eaa274] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span></button><div className={`grid transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden"><p className="type-body px-5 pb-5">{description}</p></div></div></article>;
        })}
      </div>
    </div>
    <div className="hidden w-full md:block">
      <h2 className="type-h2">Regenerative Treatments</h2>
      <div className="mt-12 space-y-7">
        {regenTreatments.map(({ title, description }) => <div key={title}><h3 className="type-h3">{title}</h3><p className="type-body mt-2 max-w-[700px]">{description}</p></div>)}
      </div>
    </div>
    <div className="relative hidden h-[360px] w-full overflow-hidden rounded-2xl sm:h-[450px] md:order-first md:block md:h-[574px]"><img src={photos.regen} alt="Regenerative treatment" loading="lazy" className="h-full w-full object-cover object-center" /></div>
  </div>
</section>
 

<footer className="w-full overflow-hidden bg-[#03091b] text-white">
  {/* Top Footer Content */}
  <div className="grid w-full grid-cols-1 gap-12 px-8 py-[16px] sm:px-10 md:grid-cols-2 md:px-[7.5%] md:py-20 lg:grid-cols-[0.8fr_1.3fr_1fr] lg:gap-14">

    {/* ================= SOCIAL LINKS ================= */}
    <div>
      <h3 className="font-zapf text-[32px] font-normal leading-none text-white md:text-[40px]">
        FOLLOW ME
      </h3>

      <div className="mt-10 space-y-6">
        {[
          {
            name: "LinkedIn",
            href: "https://www.linkedin.com/in/drgeoffreyvaz/",
          },
          {
            name: "Instagram",
            href: "https://www.instagram.com/maven.esthetics/",
          },
          {
            name: "Facebook",
            href: "https://www.facebook.com/mavenestheticsindia",
          },
          {
            name: "YouTube",
            href: "https://youtube.com/@drgeoffreyvaz?si=RyJmPGm7X9Vxa-Uc",
          },
        ].map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              flex
              w-[260px]
              items-center
              justify-between
              font-sans
              text-[20px]
              font-normal
              text-[#c8c7d0]
              transition-colors
              duration-300
              hover:text-white
              md:text-[21px]
            "
          >
            <span>{social.name}</span>

            <span
              className="
                text-[25px]
                leading-none
                text-[#c8c7d0]
                transition-transform
                duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
            >
              ↗
            </span>
          </a>
        ))}
      </div>
    </div>

    {/* ================= CLINICS ================= */}
    <div id="clinics" className="scroll-mt-[108px]">
      <h3 className="font-zapf text-[32px] font-normal leading-none text-white md:text-[40px]">
        OUR CLINICS
      </h3>

      <div className="mt-10 space-y-4">
        {clinics.map((clinic) => (
          <a
            key={clinic.area}
            href={clinic.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-soft group block rounded-2xl p-5 transition hover:bg-white/10"
          >
            <span className="flex items-center justify-between gap-4">
              <span className="font-sans text-[15px] font-bold uppercase tracking-widest text-[#eaa274]">
                {clinic.area}
              </span>
              <span className="type-label transition">
                Directions <span aria-hidden="true">↗</span>
              </span>
            </span>
            <span className="type-body mt-3 block">
              {clinic.address}
            </span>
          </a>
        ))}
      </div>
    </div>

    {/* ================= NAVIGATION ================= */}
    <nav className="w-full md:col-span-2 lg:col-span-1">
      {[
        {
          label: "HOME",
          number: "01",
          href: "#top",
        },
        {
          label: "ABOUT",
          number: "02",
          href: "#about",
        },
        {
          label: "CONTACT",
          number: "03",
          href: "#clinics",
        },
      ].map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="
            group
            flex
            h-[62px]
            w-full
            items-center
            justify-between
            border-b
            border-[#3a3b45]
            transition-colors
            duration-300
            hover:border-white/60
          "
        >
          <span
            className="
              font-sans
              text-[22px]
              font-semibold
              tracking-[0.14em]
              text-white
              transition-transform
              duration-300
              group-hover:translate-x-1
              md:text-[25px]
            "
          >
            {item.label}
          </span>

          <span
            className="
              font-sans
              text-[20px]
              font-normal
              text-[#9b9ba5]
            "
          >
            {item.number}
          </span>
        </a>
      ))}
    </nav>
  </div>

  {/* ================= LARGE NAME ================= */}
  <div className="relative mt-4 w-full overflow-hidden px-4 sm:px-6 md:px-[7%]">
    <div className="relative overflow-hidden">
      <h2
        className="
          whitespace-nowrap
          font-zapf
          text-[clamp(54px,13vw,280px)]
          font-medium
          uppercase
          leading-[0.8]
          tracking-[-0.04em]
          text-white
        "
      >
        GEOFFREY VAZ
      </h2>

      {/* Bottom fade */}
      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          bottom-0
          h-[55%]
          bg-gradient-to-t
          from-[#03091b]
          via-[#03091b]/85
          to-transparent
        "
      />
    </div>
  </div>

  {/* Bottom spacing */}
  <div className="h-10 bg-[#03091b] md:h-14" />
</footer>
 
      {/* Footer */}
      {/* <footer className="border-t border-[#eaa274]/30 bg-[#020614] px-6 py-16 text-center md:px-[7.5%]">
        <a href="#top" className="font-display text-2xl italic tracking-wider">Dr. Geoffrey Vaz</a>
        <p className="mx-auto mt-4 max-w-xl font-display text-base text-[#e0dce5]">Individualized aesthetic care. Informed decisions. Thoughtful outcomes.</p>
        <div className="my-8 flex flex-col justify-center gap-5 font-sans text-xs uppercase tracking-widest sm:flex-row sm:gap-8"><a href="#about" className="hover:text-[#eaa274]">About</a><a href="#consult" className="hover:text-[#eaa274]">Contact</a><a href="#consult" className="hover:text-[#eaa274]">Book Consultation</a></div>
        <small className="text-xs text-[#9895a5]">© {new Date().getFullYear()} Geoffrey Vaz. All rights reserved. Website content is informational and is not a substitute for medical advice.</small>
      </footer> */}
    </main>
  );
}
