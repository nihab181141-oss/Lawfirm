import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {
  ConsultationModal,
  type ModalMode,
} from './components/ConsultationModal';
import {
  HireExpertButton,
  PillarIcon,
  PracticeEmblem,
  TestimonialAvatar,
} from './components/LegalGlyphs';
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_PRACTICE_LINKS,
  PRACTICE_AREAS,
  SERVICE_PILLARS,
  TESTIMONIALS,
} from './data/legalData';

export default function App() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openHireModal = (specialty?: string) => {
    setMobileMenuOpen(false);
    setModalMode({type: 'hire', specialty});
  };

  const openActionModal = (type: 'signup' | 'contact' | 'lawyers') => {
    setMobileMenuOpen(false);
    setModalMode({type});
  };

  return (
    <div className="min-h-screen bg-[#F1ECE9] text-[#0B0B0B] overflow-x-clip">
      {/* Top Navigation Bar */}
      <header className="relative z-40 w-full max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 pb-4 flex items-center justify-between gap-6">
        <a
          href="#home"
          className="font-sans text-[22px] sm:text-[24px] font-bold tracking-[-0.04em] text-[#0B0B0B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BD563E]"
        >
          ofsp_ce
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-10 text-[11px] lg:text-[12px] font-semibold tracking-[0.08em] uppercase text-[#4B4642]"
        >
          <a
            href="#home"
            className="text-[#BD563E] hover:text-[#9E422C] transition-colors whitespace-nowrap shrink-0"
          >
            HOME
          </a>
          <a
            href="#about-us"
            className="hover:text-[#0B0B0B] transition-colors whitespace-nowrap shrink-0"
          >
            ABOUT US
          </a>
          <button
            type="button"
            onClick={() => openActionModal('lawyers')}
            className="hover:text-[#0B0B0B] transition-colors cursor-pointer uppercase whitespace-nowrap shrink-0"
          >
            FIND LAWYER
          </button>
          <button
            type="button"
            onClick={() => openActionModal('contact')}
            className="hover:text-[#0B0B0B] transition-colors cursor-pointer uppercase whitespace-nowrap shrink-0"
          >
            CONTACT US
          </button>
        </nav>

        {/* Right Primary Organic Pebble CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openActionModal('signup')}
            className="hidden sm:inline-flex pebble-btn items-center justify-center bg-[#0B0B0B] text-white text-[11px] font-semibold uppercase tracking-[0.08em] px-6 h-[48px] -rotate-6 hover:rotate-0 hover:bg-[#BD563E] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BD563E]"
          >
            SIGN UP
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#0B0B0B] hover:bg-[#0B0B0B]/8 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden relative z-30 mx-5 mb-4 rounded-2xl bg-[#F8F6F4] border border-[#0B0B0B]/10 p-5 shadow-lg">
          <nav className="flex flex-col gap-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#35312E]">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-[#BD563E]"
            >
              HOME
            </a>
            <a
              href="#about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-[#0B0B0B]"
            >
              ABOUT US
            </a>
            <button
              type="button"
              onClick={() => openActionModal('lawyers')}
              className="py-2 text-left uppercase hover:text-[#0B0B0B] cursor-pointer"
            >
              FIND LAWYER
            </button>
            <button
              type="button"
              onClick={() => openActionModal('contact')}
              className="py-2 text-left uppercase hover:text-[#0B0B0B] cursor-pointer"
            >
              CONTACT US
            </button>
            <button
              type="button"
              onClick={() => openActionModal('signup')}
              className="mt-2 py-3 px-6 rounded-full bg-[#0B0B0B] text-white text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#BD563E] transition-colors cursor-pointer"
            >
              SIGN UP
            </button>
          </nav>
        </div>
      )}

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 sm:pt-8 lg:pt-10 pb-0"
        >
          {/* Giant Soft Architectural Backdrop Text */}
          <div
            aria-hidden="true"
            className="backdrop-word pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-[30%] sm:top-[22%] lg:top-[24%] text-[24vw] sm:text-[21vw] lg:text-[230px] whitespace-nowrap z-0 tracking-[0.06em]"
          >
            LAWYER
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-4 min-h-[520px] lg:min-h-[580px]">
            {/* Left Column: Headline + CTA + Subcopy */}
            <div className="lg:col-span-5 flex flex-col justify-between lg:pb-16 pt-2 lg:pt-8 text-center lg:text-left items-center lg:items-start">
              <div>
                <h1 className="font-display font-bold text-[#0B0B0B] text-[42px] sm:text-[54px] lg:text-[62px] xl:text-[66px] leading-[1.06] tracking-[-0.02em] max-w-[480px] text-balance">
                  We Specialise In All Aspects Of Law
                </h1>

                <div className="mt-7 sm:mt-9 flex justify-center lg:justify-start">
                  <HireExpertButton onClick={() => openHireModal()} />
                </div>
              </div>

              <p className="mt-10 lg:mt-20 text-[13px] sm:text-[14px] leading-[1.6] text-[#5C5752] max-w-[260px]">
                We offer flexible payment structures and fee plans. We are one
                of the largest criminal defence teams.
              </p>
            </div>

            {/* Center Focal Column: Lady Justice Bronze Statue + Terracotta & Ochre Blobs */}
            <div className="lg:col-span-5 relative flex items-end justify-center min-h-[420px] sm:min-h-[500px] lg:min-h-[570px] -mb-1 sm:-mb-2 lg:translate-y-4">
              {/* Organic Terracotta Blob behind statue */}
              <svg
                viewBox="0 0 420 420"
                aria-hidden="true"
                className="w-[310px] sm:w-[390px] lg:w-[410px] h-auto absolute left-1/2 -translate-x-1/2 bottom-[38px] sm:bottom-[52px] z-0"
              >
                <path
                  d="M222 28C302 22 362 96 368 188C374 274 334 366 250 388C164 410 74 358 58 274C42 188 106 130 144 82C168 52 182 31 222 28Z"
                  fill="#BD563E"
                />
              </svg>

              {/* Soft Ochre Secondary Organic Blob */}
              <svg
                viewBox="0 0 180 220"
                aria-hidden="true"
                className="w-[100px] sm:w-[128px] lg:w-[136px] h-auto absolute right-[12%] sm:right-[16%] lg:right-[6%] bottom-[78px] sm:bottom-[92px] z-0"
              >
                <path
                  d="M84 14C132 10 166 56 164 114C162 170 130 206 86 208C40 210 14 172 16 112C18 52 40 18 84 14Z"
                  fill="#E3C582"
                />
              </svg>

              {/* Hero Bronze Lady Justice Cutout */}
              <img
                src="/images/hero-justice.png"
                alt="Classical bronze statue of Lady Justice holding scales and sword"
                referrerPolicy="no-referrer"
                className="relative z-10 w-[300px] sm:w-[385px] lg:w-[430px] max-w-none h-auto object-contain select-none drop-shadow-[0_18px_28px_rgba(11,11,11,0.14)]"
              />
            </div>

            {/* Right Column: Experience Copy */}
            <div className="lg:col-span-2 flex flex-col justify-between items-center lg:items-start text-center lg:text-left lg:self-stretch pb-8 lg:pb-20 pt-2 lg:pt-24">
              <p className="text-[12.5px] sm:text-[13px] leading-[1.6] text-[#5C5752] max-w-[180px] tabular-nums">
                Our lawyers have over 60 years of combined legal experience. We
                have defended clients in over 10,000 criminal cases.
              </p>
            </div>
          </div>
        </section>

        {/* 2. PRACTICE AREAS CARD */}
        <section
          id="practice-areas"
          className="relative z-20 max-w-[1120px] mx-auto px-5 sm:px-8"
        >
          {/* Overlapping Wooden Judge's Gavel perched on right shoulder */}
          <div className="pointer-events-none select-none hidden md:block absolute -top-[92px] lg:-top-[108px] -right-2 lg:-right-12 z-30 w-[195px] lg:w-[235px]">
            <img
              src="/images/wooden-gavel.jpg"
              alt="Wooden judge gavel and sound block"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="bg-[#F8F6F4] rounded-md px-6 sm:px-12 lg:px-20 pt-14 sm:pt-20 pb-16 sm:pb-20">
            <h2 className="font-display font-bold text-[#0B0B0B] text-center text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.18] max-w-[660px] mx-auto text-balance">
              The virtue of justice consists in moderation as regulated by
              wisdom
            </h2>

            {/* 3-Column Practice Areas */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 max-w-[900px] mx-auto">
              {PRACTICE_AREAS.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setModalMode({type: 'practice', area})}
                  className="group text-left flex flex-col items-center md:items-start text-center md:text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#BD563E] rounded-lg transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="mb-4 transition-transform duration-200 group-hover:scale-105">
                    <PracticeEmblem type={area.id} />
                  </div>
                  <h3 className="font-display font-bold text-[19px] sm:text-[20px] text-[#0B0B0B] mb-2.5 group-hover:text-[#BD563E] transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-[13px] leading-[1.65] text-[#5C5752] max-w-[240px]">
                    {area.shortDesc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. GUIDANCE SPLIT SECTION ("If you are in trouble our lawyers can guide you") */}
        <section
          id="about-us"
          className="relative max-w-[1060px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 lg:pt-28 pb-16 sm:pb-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-12 lg:gap-16">
            {/* Left Portrait in Organic Ochre Blob + Terracotta Accent Blob */}
            <div className="md:col-span-6 flex justify-center">
              <div className="relative w-[290px] sm:w-[350px] lg:w-[380px] aspect-square flex items-center justify-center">
                {/* Main ochre blob holding smiling female lawyer */}
                <div className="woman-blob-mask w-[86%] h-[88%] overflow-hidden bg-[#E3C582] relative z-10 shadow-[0_14px_30px_rgba(11,11,11,0.06)]">
                  <img
                    src="/images/lawyer-woman.jpg"
                    alt="Smiling female lawyer in black legal robe"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top scale-[1.06]"
                  />
                </div>

                {/* Overlapping Terracotta Accent Blob at bottom-right */}
                <svg
                  viewBox="0 0 180 200"
                  aria-hidden="true"
                  className="w-[104px] sm:w-[128px] lg:w-[138px] h-auto absolute right-[2%] sm:right-[0%] bottom-[4%] z-20 pointer-events-none"
                >
                  <path
                    d="M92 14C144 10 174 56 170 112C166 164 128 194 82 192C34 190 8 152 12 96C16 42 42 18 92 14Z"
                    fill="#BD563E"
                  />
                </svg>
              </div>
            </div>

            {/* Right Text Block */}
            <div className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left">
              <h2 className="font-display font-bold text-[#0B0B0B] text-[34px] sm:text-[40px] lg:text-[44px] leading-[1.12] max-w-[380px] text-balance">
                If you are in trouble our lawyers can guide you
              </h2>
              <p className="mt-5 text-[14px] leading-[1.68] text-[#5C5752] max-w-[340px]">
                We help startup teams and individuals get clear expertise,
                planning, and courtroom defence from dedicated lawyers focused
                on protecting your rights.
              </p>
              <div className="mt-8">
                <HireExpertButton onClick={() => openHireModal()} />
              </div>
            </div>
          </div>
        </section>

        {/* 4. MAIN SERVICE FEATURE SECTION ("We are Ready to Provide Best service for Our Client") */}
        <section
          id="services"
          className="relative max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-14 pb-20 sm:pb-28"
        >
          {/* Giant Soft Architectural Backdrop Text */}
          <div
            aria-hidden="true"
            className="backdrop-word pointer-events-none select-none absolute left-1/2 -translate-x-1/2 top-0 sm:-top-4 text-[22vw] sm:text-[20vw] lg:text-[225px] whitespace-nowrap z-0 tracking-[0.06em]"
          >
            LAWYER
          </div>

          {/* Floating Crossed Fountain Pens at top-left */}
          <div className="pointer-events-none select-none hidden md:block relative z-30 -mb-20 lg:-mb-24 ml-[4%] lg:ml-[6%] w-[180px] lg:w-[225px] -rotate-12">
            <img
              src="/images/fountain-pens.jpg"
              alt="Luxury black and gold fountain pens"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain mix-blend-multiply"
            />
          </div>

          {/* Overlapping Organic Composition */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center lg:items-end gap-8 lg:gap-0 pt-6 lg:pt-8">
            {/* Left Terracotta Organic Blob */}
            <div className="lg:col-span-5 relative z-10 flex items-center justify-center lg:justify-start">
              <div className="relative w-full max-w-[490px] min-h-[360px] sm:min-h-[410px] flex flex-col justify-center px-10 sm:px-14 py-14">
                <svg
                  viewBox="0 0 540 440"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full z-0"
                >
                  <path
                    d="M286 24C404 4 498 86 520 198C542 308 468 360 364 388C252 418 134 452 56 376C-18 304 4 176 74 102C136 36 202 38 286 24Z"
                    fill="#BD563E"
                  />
                </svg>

                <div className="relative z-10 max-w-[270px] sm:max-w-[290px] mx-auto lg:mx-0 text-center lg:text-left">
                  <h2 className="font-display font-bold text-white text-[30px] sm:text-[34px] leading-[1.14] text-balance">
                    We are Ready to Provide Best service for Our Client
                  </h2>
                  <p className="mt-4 text-[13px] leading-[1.65] text-white/88">
                    Decades of combined courtroom experience ready to build your
                    strongest possible legal defence.
                  </p>
                  <div className="mt-7 flex justify-center lg:justify-start">
                    <HireExpertButton
                      variant="terracottaBg"
                      onClick={() => openHireModal()}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Center Male Attorney holding open book & gavel */}
            <div className="lg:col-span-3 relative z-30 flex items-end justify-center lg:-mx-20 -mt-6 lg:mt-0">
              <img
                src="/images/lawyer-man.png"
                alt="Male barrister holding an open law book and wooden gavel"
                referrerPolicy="no-referrer"
                className="w-[290px] sm:w-[350px] lg:w-[400px] max-w-none h-auto object-contain select-none drop-shadow-[0_14px_26px_rgba(11,11,11,0.18)]"
              />
            </div>

            {/* Right Ochre Organic Blob with 3 stacked value points */}
            <div className="lg:col-span-4 relative z-10 flex items-center justify-center lg:justify-end -mt-6 lg:mt-0">
              <div className="relative w-full max-w-[410px] min-h-[370px] sm:min-h-[410px] flex flex-col justify-center px-10 sm:px-14 lg:pl-20 lg:pr-10 py-12">
                <svg
                  viewBox="0 0 420 440"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full z-0"
                >
                  <path
                    d="M210 22C312 10 402 92 406 206C410 318 338 424 224 422C112 420 18 340 16 226C14 114 96 36 210 22Z"
                    fill="#E3C582"
                  />
                </svg>

                <div className="relative z-10 space-y-6">
                  {SERVICE_PILLARS.map((pillar) => (
                    <div key={pillar.id} className="text-left">
                      <div className="mb-1.5 inline-flex items-center justify-center">
                        <PillarIcon type={pillar.id} />
                      </div>
                      <h3 className="font-display font-bold text-[16px] sm:text-[17px] text-[#0B0B0B]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-[1.55] text-[#3F3A35] max-w-[210px]">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. TESTIMONIALS SECTION ("Hear What Our Customers have to Say") */}
        <section className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 text-center lg:text-left">
              <h2 className="font-display font-bold text-[#0B0B0B] text-[30px] sm:text-[34px] lg:text-[36px] leading-[1.16] max-w-[290px] mx-auto lg:mx-0 text-balance">
                Hear What Our Customers have to Say
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-12 pt-1">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col items-center sm:items-start text-center sm:text-left"
                >
                  <p className="text-[13px] sm:text-[13.5px] leading-[1.68] text-[#5C5752] max-w-[290px] mb-5">
                    {item.quote}
                  </p>
                  <div className="flex items-center gap-3.5">
                    <TestimonialAvatar
                      id={item.id}
                      name={item.name}
                      bg={item.avatarBg}
                    />
                    <div className="text-left">
                      <p className="text-[13.5px] font-bold text-[#0B0B0B] leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[11.5px] text-[#6E6964] mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 6. DARK OBSIDIAN FOOTER */}
      <footer className="max-w-[1180px] mx-auto px-3 sm:px-6 lg:px-8 pt-2">
        <div className="relative bg-[#070707] text-white rounded-t-[20px] sm:rounded-t-[26px] overflow-hidden px-7 sm:px-12 lg:px-14 pt-12 sm:pt-14 pb-8">
          {/* Terracotta decorative organic blob peeking behind Lady Justice on right */}
          <svg
            viewBox="0 0 280 280"
            aria-hidden="true"
            className="hidden sm:block pointer-events-none select-none absolute -right-10 -bottom-16 w-[250px] lg:w-[300px] h-auto z-0 opacity-95"
          >
            <path
              d="M148 16C228 8 274 72 268 152C262 228 202 270 124 264C46 258 8 204 16 126C24 52 74 22 148 16Z"
              fill="#BD563E"
            />
          </svg>

          {/* Footer Lady Justice Bronze Statue emerging right side */}
          <div className="hidden md:block pointer-events-none select-none absolute right-2 lg:right-8 bottom-0 w-[210px] lg:w-[255px] z-10">
            <img
              src="/images/hero-justice.png"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain object-bottom translate-y-[26%] brightness-[1.08] contrast-[1.12] saturate-[1.08] drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
            />
          </div>

          {/* 4-Column Footer Grid */}
          <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10">
            {/* Brand Column */}
            <div className="lg:col-span-3">
              <a
                href="#home"
                className="font-sans text-[24px] font-bold tracking-[-0.04em] text-white"
              >
                ofsp_ce
              </a>
              <p className="mt-4 text-[12px] leading-[1.68] text-[#A8A39E] max-w-[210px]">
                Our clients range from FTSE companies, to large organisations
                and some small local businesses who are striving to expand.
              </p>
            </div>

            {/* Practice Areas */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white mb-4">
                PRACTICE AREAS
              </h3>
              <ul className="space-y-2.5 text-[12px] text-[#A8A39E]">
                {FOOTER_PRACTICE_LINKS.map((link) => (
                  <li key={link.label}>
                    {'href' in link ? (
                      <a
                        href={link.href}
                        className="hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openActionModal(link.action)}
                        className="hover:text-white transition-colors cursor-pointer"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="lg:col-span-2">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white mb-4">
                COMPANY
              </h3>
              <ul className="space-y-2.5 text-[12px] text-[#A8A39E]">
                {FOOTER_COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    {'href' in link ? (
                      <a
                        href={link.href}
                        className="hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openActionModal(link.action)}
                        className="hover:text-white transition-colors cursor-pointer"
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* United States Contact */}
            <div className="lg:col-span-3">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-white mb-4">
                UNITED STATES
              </h3>
              <address className="not-italic space-y-2 text-[12px] leading-[1.6] text-[#A8A39E]">
                <p>1600 Amphitheatre Parkway</p>
                <p>Mountain View CA 94043</p>
                <p>
                  Tel:{' '}
                  <a
                    href="tel:+11231234567"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    (123) 123-4567
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href="mailto:contact@ofspace-law.com"
                    className="hover:text-white underline underline-offset-2 transition-colors"
                  >
                    contact@ofspace-law.com
                  </a>
                </p>
              </address>
            </div>
          </div>

          {/* Bottom Attribution Bar */}
          <div className="relative z-20 border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#A8A39E]">
            <p>© {new Date().getFullYear()} ofsp_ce Legal. All rights reserved.</p>
            <p className="font-medium text-white/90 tracking-[0.02em]">
              Made by Floraxen Labs.
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Modal for Hire Expert, Sign Up, Contact, Practice Details & Lawyer Directory */}
      <ConsultationModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onSwitchToHire={(specialty) => setModalMode({type: 'hire', specialty})}
      />
    </div>
  );
}
