import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";

const MEGAMIND_URL = "https://oakville.megamindlearning.com/";

const PROGRAMS: { label: string; text: string }[] = [
  {
    label: "High School Math",
    text: "MTH1W, Grade 10 Math, Functions (MCR3U), Advanced Functions (MHF4U) & Calculus (MCV4U)",
  },
  {
    label: "Sciences & IB / AP",
    text: "Physics (SPH3U/4U), Chemistry (SCH3U/4U), Biology (SBI3U/4U) & IB / AP exam prep",
  },
  {
    label: "STEM, English & French",
    text: "Python, Web Design, Robotics & AI, High School English, Core/Immersion French & OSSLT",
  },
  {
    label: "Oakville Centre",
    text: "4-student max groups at 3485 Rebecca St, Unit 105, Oakville — 647-325-6342",
  },
];

const SCREENSHOTS: {
  src: string;
  alt: string;
  label: string;
  caption: string;
  href: string;
  bg: string;
  width: number;
  height: number;
}[] = [
  {
    src: "/sponsors/megamind-programs.png",
    alt: "All Programs at Megamind Learning Centre Oakville including Academic Tutoring, High School Programs, Coding, Robotics and AI, and EQAO/OSSLT Prep",
    label: "Programs",
    caption: "19 Ontario-curriculum, coding & high school streams",
    href: "https://oakville.megamindlearning.com/programs/",
    bg: "bg-[#f6f8fc]",
    width: 1200,
    height: 715,
  },
  {
    src: "/sponsors/megamind-results.png",
    alt: "Megamind Learning Centre Oakville results: 91% improved at least one letter grade within 10 weeks, 4.9 Google rating, 100% OSSLT pass rate",
    label: "Results",
    caption: "91% improved 1+ letter grade within 10 weeks",
    href: MEGAMIND_URL,
    bg: "bg-white",
    width: 1200,
    height: 517,
  },
  {
    src: "/sponsors/megamind-reviews.png",
    alt: "Oakville parent reviews for Megamind Learning Centre including Grade 12 Chemistry grade improvement from 67 to 84",
    label: "Reviews",
    caption: "4.9 out of 5 rated by Oakville parents & students",
    href: MEGAMIND_URL,
    bg: "bg-[#f6f8fc]",
    width: 1200,
    height: 604,
  },
];

export function SponsorsSection() {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-title"
      className="wrap mt-20 md:mt-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2
            id="sponsors-title"
            className="heading text-[clamp(2rem,4.2vw,3rem)]"
          >
            Sponsors
          </h2>
          <p className="mt-3 text-fg-2 text-lg prose-measure">
            The WOSS Triple Olympiad is free for every HDSB student thanks to
            our sponsors.
          </p>
        </div>
        <Link href="/sponsor" className="btn btn-ghost">
          Become a sponsor
          <Arrow />
        </Link>
      </div>

      {/* Featured sponsor panel */}
      <article
        aria-labelledby="megamind-title"
        className="mt-8 border border-brand-dark border-t-2 border-t-brand bg-[#0a1a0f]"
      >
        {/* Sponsor identity header */}
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#24452f] bg-[#0f2e18] px-5 py-5 md:px-8 md:py-6">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={MEGAMIND_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-line bg-white px-3.5 py-2 transition-colors hover:border-brand-accent"
              aria-label="Megamind Learning Centre Oakville website"
            >
              <Image
                src="/sponsors/megamind-logo.svg"
                alt="Megamind Learning Centre logo"
                width={180}
                height={48}
                className="block h-10 w-auto md:h-11"
              />
            </a>
            <div>
              <h3
                id="megamind-title"
                className="heading text-[clamp(1.25rem,2.4vw,1.75rem)] text-fg"
              >
                Megamind Learning Centre &ndash; Oakville
              </h3>
              <a
                href={MEGAMIND_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="data link mt-1.5 inline-block text-xs md:text-[0.8125rem]"
              >
                oakville.megamindlearning.com
              </a>
            </div>
          </div>

          <a
            href={MEGAMIND_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Visit Megamind Oakville
            <Arrow />
          </a>
        </div>

        {/* Main copy + primary homepage screenshot */}
        <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 flex flex-col">
            <h4 className="heading text-[clamp(1.45rem,2.5vw,2rem)] text-fg">
              Don&apos;t Let Your Olympiad Edge Fade After This Week!
            </h4>
            <p className="mt-4 text-fg-2 text-[1.03125rem] leading-relaxed prose-measure">
              Final exams and university admissions wait for no one&mdash;and
              our 4-student max groups at Megamind Learning Centre &ndash;
              Oakville fill up fast! Lock in your academic advantage now with
              Ontario-curriculum tutoring and IB / AP prep:
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-[3px] sm:grid-cols-2">
              {PROGRAMS.map((p) => (
                <div key={p.label} className="cell min-h-[6.75rem] gap-3 p-3.5">
                  <dt className="cell-num text-brand-accent">{p.label}</dt>
                  <dd className="text-[0.875rem] leading-snug text-fg text-pretty">
                    {p.text}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`${MEGAMIND_URL}#book`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary px-5"
              >
                Book Free Trial
                <Arrow />
              </a>
              <a
                href="https://oakville.megamindlearning.com/programs/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost bg-ground px-5"
              >
                Explore Programs
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <a
              href={MEGAMIND_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-[#24452f] bg-ground p-[3px] transition-colors hover:border-brand"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line bg-ink-1 px-3 py-2">
                <span className="data truncate text-[0.6875rem] text-fg-3">
                  oakville.megamindlearning.com
                </span>
                <span className="data inline-flex shrink-0 items-center gap-1.5 text-[0.6875rem] text-brand-accent group-hover:text-fg transition-colors">
                  Open website
                  <Arrow className="h-3 w-3" />
                </span>
              </div>
              <div className="overflow-hidden bg-[#132c57]">
                <Image
                  src="/sponsors/megamind-hero.png"
                  alt="Megamind Learning Centre Oakville homepage showing Where Oakville Students Build Real Skills, free trial booking form, and 5,000+ students helped"
                  width={1440}
                  height={990}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="block h-auto w-full"
                />
              </div>
            </a>
          </div>
        </div>

        {/* Secondary screenshots strip */}
        <div className="border-t border-[#24452f] px-5 py-5 md:px-8 md:py-6">
          <div className="grid gap-4 md:grid-cols-3">
            {SCREENSHOTS.map((shot) => (
              <a
                key={shot.src}
                href={shot.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col border border-line-2 bg-ground p-[3px] transition-colors hover:border-brand"
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden ${shot.bg}`}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-contain p-1.5"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-1.5 border-t border-line bg-ink-1 px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="cell-num text-brand-accent">
                      {shot.label}
                    </span>
                    <Arrow className="h-3 w-3 text-fg-3 group-hover:text-brand-accent transition-colors" />
                  </div>
                  <p className="text-[0.8125rem] leading-snug text-fg-2 group-hover:text-fg transition-colors">
                    {shot.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
