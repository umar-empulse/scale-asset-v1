
import {
  ArrowUpRight,
  Compass,
  MapPinned,
  ClipboardCheck,
  House,
} from "lucide-react";

import { ScrollReveal } from "@/components/site/scroll-reveal";

const journeySteps = [
  {
    number: "01",
    title: "Understand Your Needs",
    description:
      "Tell us your budget, preferred location and the type of property you are looking for.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Explore Properties",
    description:
      "Discover suitable properties and compare locations, features and available options.",
    icon: MapPinned,
  },
  {
    number: "03",
    title: "Review & Plan",
    description:
      "Understand pricing, documentation and available financing options before moving ahead.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Move Forward",
    description:
      "Get guidance through the next steps, paperwork and property handover.",
    icon: House,
  },
];

export default function ApproachSection() {
  return (
    <section className="overflow-hidden bg-[#0b0d0c] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-12">
        <ScrollReveal className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c9a96e]">
            From vision to place
          </span>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#f3f0e8] sm:text-5xl lg:text-6xl">
            Your journey,
            <br />
            <span className="italic text-[#c9a96e]">
              thoughtfully guided.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#a7a99f] sm:text-base">
            Finding the right property should feel simple. Follow a clear
            journey with helpful guidance at every step.
          </p>
        </ScrollReveal>

        {/* Desktop curved journey */}
        <div className="relative mx-auto hidden max-w-6xl lg:block">
          <svg
            viewBox="0 0 1000 390"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="approachJourneyGradient"
                x1="0"
                y1="0"
                x2="1000"
                y2="390"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#8c744e" />
                <stop offset="0.5" stopColor="#d6b77d" />
                <stop offset="1" stopColor="#c9a96e" />
              </linearGradient>
            </defs>

            <path
              d="M 70 195 C 130 195 145 65 250 65 S 375 195 500 195 S 625 325 750 325 S 870 195 930 195"
              stroke="white"
              strokeOpacity="0.07"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M 70 195 C 130 195 145 65 250 65 S 375 195 500 195 S 625 325 750 325 S 870 195 930 195"
              stroke="url(#approachJourneyGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="8 8"
            />
          </svg>

          <div className="relative grid min-h-[30rem] grid-cols-4">
            {journeySteps.map((step, index) => {
              const Icon = step.icon;

              const positions = [
                "self-center -translate-y-20",
                "self-start mt-2 translate-y-3",
                "self-end mb-2 -translate-y-3",
                "self-center translate-y-20",
              ];

              return (
                <ScrollReveal
                  key={step.number}
                  className={`relative z-10 flex flex-col items-center ${positions[index]}`}
                >
                  <div className="group relative mb-5 flex flex-col items-center">
                    <div className="flex size-14 items-center justify-center rounded-full border border-[#c9a96e]/60 bg-[#111512] text-[#c9a96e] shadow-[0_0_30px_rgba(201,169,110,0.12)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#c9a96e] group-hover:text-[#0b0d0c]">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>

                    <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-[#c9a96e] text-[10px] font-bold text-[#0b0d0c]">
                      {step.number}
                    </span>

                    <span className="mt-3 size-2 rounded-full bg-[#c9a96e] shadow-[0_0_12px_rgba(201,169,110,0.6)]" />
                  </div>

                  <div className="w-full max-w-56 rounded-2xl border border-white/10 bg-[#141815]/95 p-5 text-center shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a96e]/50 hover:bg-[#191e1a]">
                    <h3 className="font-serif text-xl text-[#f3f0e8]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-[#a7a99f]">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Mobile and tablet journey */}
        {/* <div className="relative mx-auto max-w-2xl lg:hidden">
          <svg
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M 22 40 C 22 100 75 110 75 165 S 22 250 22 290 S 75 390 75 420 S 22 510 22 555 S 75 650 75 685 S 22 780 22 820 L 22 960"
              stroke="#c9a96e"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="3 4"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="relative flex flex-col gap-8 sm:gap-10">
            {journeySteps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <ScrollReveal key={step.number}>
                  <div
                    className={`flex items-center gap-3 sm:gap-5 ${isLeft ? "flex-row" : "flex-row-reverse"
                      }`}
                  >
                    <div className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#141815] p-4 transition-colors duration-300 hover:border-[#c9a96e]/40 sm:p-6">
                      <span className="mb-3 block text-xs font-semibold tracking-widest text-[#c9a96e]">
                        STEP {step.number}
                      </span>

                      <h3 className="font-serif text-lg leading-snug text-[#f3f0e8] sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-[#a7a99f] sm:text-sm">
                        {step.description}
                      </p>
                    </div>

                    <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-[#c9a96e]/60 bg-[#111512] text-[#c9a96e] shadow-[0_0_20px_rgba(201,169,110,0.12)] sm:size-14">
                      <Icon size={21} strokeWidth={1.6} />

                      <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-[#c9a96e] text-[9px] font-bold text-[#0b0d0c]">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div> */}


        {/* Mobile and tablet winding journey */}
        <div className="relative mx-auto max-w-xl lg:hidden">
          {/* Continuous S-shaped route */}
          <svg
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M 88 110
         C 88 210, 12 250, 12 370
         S 88 510, 88 630
         S 12 770, 12 890"
              stroke="white"
              strokeOpacity="0.07"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />

            <path
              d="M 88 110
         C 88 210, 12 250, 12 370
         S 88 510, 88 630
         S 12 770, 12 890"
              stroke="#c9a96e"
              strokeOpacity="0.8"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              strokeLinecap="round"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="relative flex flex-col gap-2">
            {journeySteps.map((step, index) => {
              const Icon = step.icon;
              const isLeft = index % 2 === 0;

              return (
                <ScrollReveal key={step.number}>
                  <div
                    className={`flex min-h-48 items-center gap-3 sm:min-h-60 sm:gap-5 ${isLeft ? "flex-row" : "flex-row-reverse"
                      }`}
                  >
                    {/* Journey card */}
                    <div className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#141815] p-4 shadow-xl transition-all duration-300 hover:border-[#c9a96e]/50 sm:p-6">
                      <span className="mb-3 block text-[0.65rem] font-semibold tracking-[0.2em] text-[#c9a96e]">
                        STEP {step.number}
                      </span>

                      <h3 className="font-serif text-lg leading-snug text-[#f3f0e8] sm:text-2xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 text-xs leading-6 text-[#a7a99f] sm:text-sm">
                        {step.description}
                      </p>
                    </div>

                    {/* Map marker */}
                    <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-[#c9a96e]/60 bg-[#111512] text-[#c9a96e] shadow-[0_0_25px_rgba(201,169,110,0.15)] sm:size-14">
                      <Icon size={21} strokeWidth={1.6} />

                      <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-[#c9a96e] text-[10px] font-bold text-[#0b0d0c]">
                        {step.number}
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>


        <ScrollReveal className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#c9a96e]/20 bg-[#141815] px-5 py-3">
            <House size={16} className="text-[#c9a96e}" />

            <span className="text-xs tracking-wide text-[#d6d5ce] sm:text-sm">
              From your first conversation to your new beginning.
            </span>

            <ArrowUpRight size={15} className="text-[#c9a96e]" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
