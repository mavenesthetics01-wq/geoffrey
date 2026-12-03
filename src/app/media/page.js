import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { featuredArticles, moreCoverage } from "./articles";

export const metadata = {
  title: "In the Media | Dr. Geoffrey Vaz",
  description:
    "Articles and features quoting Dr. Geoffrey Vaz in Vogue, Harper's Bazaar, Grazia, Femina, The Nod, Deccan Chronicle and more.",
};

const linkProps = { target: "_blank", rel: "noopener noreferrer" };

function FeaturedCard({ article }) {
  const label = `${article.publication}: ${article.title}`;
  const body = (
    <>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]">
        <img
          src={article.image}
          alt={label}
          width={900}
          height={1600}
          loading="lazy"
          className="block aspect-[9/16] h-auto w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <p className="truncate font-sans text-[11px] uppercase tracking-[0.14em] text-[#E9C1E4] md:text-xs">
            {article.publication}
          </p>
          <p className="mt-1 font-sans text-[11px] text-white/55 md:text-xs">{article.date}</p>
        </div>
        {article.url ? (
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-white/60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#eaa274]"
          />
        ) : (
          <span className="shrink-0 font-sans text-[10px] uppercase tracking-wider text-white/45">Print</span>
        )}
      </div>
    </>
  );

  if (!article.url) return <li className="group">{body}</li>;

  return (
    <li>
      <a href={article.url} {...linkProps} aria-label={`${label} (opens in a new tab)`} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9C1E4]">
        {body}
      </a>
    </li>
  );
}

export default function MediaPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#03091b] text-[#f6f2f5]">
      <header className="fixed inset-x-3 top-3 z-50 md:inset-x-[4%] md:top-4">
        <div className="flex h-[68px] items-center justify-between rounded-2xl border border-white/15 bg-[#280C24]/65 px-5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl backdrop-saturate-150 md:h-[80px] md:px-8">
          <Link href="/" aria-label="Dr. Geoffrey Vaz home" className="flex shrink-0 items-center">
            <img
              src="/brands/dr_geoffrey_vaz.svg"
              alt="Dr. Geoffrey Vaz"
              className="h-auto w-auto max-w-[140px] object-contain brightness-0 invert sm:max-w-[170px] md:h-[64px] md:max-w-none"
            />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden h-10 items-center gap-2 rounded-xl px-3 font-sans text-xs uppercase tracking-widest text-white/85 transition hover:bg-white/10 hover:text-[#eaa274] sm:inline-flex"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Home
            </Link>
            <Link
              href="/?book=1"
              className="glass-accent inline-flex h-10 items-center whitespace-nowrap rounded-xl px-4 font-sans text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-[#B74DAA]/45 sm:px-5 sm:text-xs sm:tracking-widest"
            >
              <span className="sm:hidden">Book Now</span>
              <span className="hidden sm:inline">Book Consultation</span>
            </Link>
          </div>
        </div>
      </header>

      <section aria-labelledby="media-page-title" className="mx-auto max-w-4xl px-6 pb-10 pt-36 text-center md:pb-14 md:pt-44">
        <p className="type-label">In the media</p>
        <h1 id="media-page-title" className="type-h2 mt-4">As Featured In</h1>
        <p className="type-lead mx-auto mt-5 max-w-2xl">
          Dr Geoffrey Vaz is quoted by India&rsquo;s leading publications on skin trends, treatment myths and what actually works.
        </p>
      </section>

      <section aria-label="Featured articles" className="mx-auto max-w-[1400px] px-4 md:px-[4%]">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-4">
          {featuredArticles.map((article) => (
            <FeaturedCard key={article.image} article={article} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-coverage-title" className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <h2 id="more-coverage-title" className="type-statement text-center">More coverage</h2>
        <ul className="mt-8 divide-y divide-white/10 border-y border-white/10 md:mt-10">
          {moreCoverage.map((item) => {
            const inner = (
              <>
                <div className="min-w-0">
                  <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#E9C1E4] md:text-xs">
                    {item.publication} <span className="text-white/45">· {item.date}</span>
                  </p>
                  <p className="type-body mt-1.5 text-white/90">{item.title}</p>
                </div>
                {item.url && (
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-white/50 transition group-hover:text-[#eaa274]"
                  />
                )}
              </>
            );
            return (
              <li key={`${item.publication}-${item.date}-${item.title}`}>
                {item.url ? (
                  <a
                    href={item.url}
                    {...linkProps}
                    className="group flex items-start justify-between gap-4 py-5 transition hover:bg-white/[0.03] md:px-3"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-start justify-between gap-4 py-5 md:px-3">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-14 text-center">
          <Link
            href="/"
            className="inline-flex h-12 items-center gap-3 rounded-xl glass-soft px-7 font-sans text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white/10"
          >
            <ArrowLeft size={18} aria-hidden="true" /> Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
