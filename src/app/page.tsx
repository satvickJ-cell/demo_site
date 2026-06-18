import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-24 md:pt-32 flex-grow">
        {/* Hero Section */}
        <section
          className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid md:grid-cols-2 gap-16 items-center"
          id="practice"
        >
          <div className="space-y-8">
            <span className="text-tertiary font-label uppercase tracking-widest text-xs font-semibold">
              Excellence in Dentistry
            </span>
            <h1 className="font-headline text-5xl md:text-7xl leading-[1.1] text-on-surface">
              Crafting Radiant Smiles with Scholarly Precision.
            </h1>
            <p className="font-body text-lg text-on-surface-variant leading-relaxed max-w-lg">
              Experience a premium standard of dental care where meticulous
              attention to detail meets advanced clinical expertise in a serene,
              curated environment.
            </p>
            <div className="pt-4">
              <Link
                className="inline-flex btn-primary px-8 py-4 rounded-full font-label font-medium text-base shadow-sm hover:opacity-90 transition-opacity"
                href="/book"
              >
                Book Your Consultation
              </Link>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-surface-container-high shadow-lg">
            <Image
              fill
              className="object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuABCr6HIkm_Fw33DV4x5JcRiS5F6kWbHX-jc16j-817D1qEgBfEmsIYAoyOVxxzN1I-l0xVqmUa7Evy0hRjWTnkQ4GfukqnhcDPxYkOrsHHEdBsgHWXFRET_g6zuyq-EJifdoCCWviaoc-qpLW4OJFqcxroGBIyDpPY4xHUQejcYJiMC_8DrayNmxapneHyC1NMLCaFhQMbEXOJRXt8HcCpIinxPZQF9iNwdEWc3EdFpr_lLUmMB-fXO0A6-bSokC_nE-00t7NG03SU"
              alt="A bright, pristine, high-end dental clinic operating room. The space is illuminated by soft, natural sunlight streaming through a large window, creating a modern, airy atmosphere. Sleek, minimalist dental equipment in white and brushed steel stands ready. The aesthetic is clean, scholarly, and exceptionally hygienic."
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>

        {/* Trust Stats Banner */}
        <section className="bg-surface-container-low py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-around items-center gap-12 text-center">
            <div className="space-y-2">
              <div className="font-headline text-4xl text-primary font-bold">
                5,000+
              </div>
              <div className="font-label text-on-surface-variant uppercase tracking-wider text-sm">
                Smiles Transformed
              </div>
            </div>
            <div className="hidden md:block w-px h-16 bg-outline-variant/30"></div>
            <div className="space-y-2">
              <div className="font-headline text-4xl text-primary font-bold">
                15+ Years
              </div>
              <div className="font-label text-on-surface-variant uppercase tracking-wider text-sm">
                Of Clinical Excellence
              </div>
            </div>
            <div className="hidden md:block w-px h-16 bg-outline-variant/30"></div>
            <div className="space-y-2">
              <div className="font-headline text-4xl text-primary font-bold">
                4.9/5
              </div>
              <div className="font-label text-on-surface-variant uppercase tracking-wider text-sm">
                Patient Satisfaction
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio / Principal Dentist */}
        <section
          className="max-w-7xl mx-auto px-6 md:px-12 py-24"
          id="specialists"
        >
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-surface-container shadow-md relative">
                <Image
                  fill
                  className="object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfQAobSH7Xgxramejr2WO1EIWuqeve2SjoHJs9B4NxTjj8u1zEYVkaMC5yVD2I9ojMNKziP-j3vSnNQy2gr1uUxVHn-F3ONbEpQr3Zbll38-cRRXmt2arKWff-HPmSfVAq3tIxirZy8MwrY1MbAJn1cVGyjxggx__wzsw5QXuWFp7MkEfUTHZybBKR4EDUitPgAKeoUej_uo-_RU3s9Iakgu056oJ4OPidoS8Djeq1dSfKJCEzqwTZPje_Qcw-6eL1ZEVbVyMaurWM"
                  alt="Dr. Julian Sterling"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-surface-container-lowest p-6 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-outline-variant/15 flex flex-col items-center">
                <span className="material-symbols-outlined text-tertiary text-4xl mb-2">
                  verified
                </span>
                <p className="font-label text-xs text-on-surface-variant text-center font-medium leading-normal">
                  Fellow of the American
                  <br />
                  College of Dentistry
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-8 pt-8 lg:pl-8">
              <span className="text-tertiary font-label uppercase tracking-widest text-xs font-semibold">
                Principal Dentist
              </span>
              <h2 className="font-headline text-4xl md:text-5xl text-on-surface leading-tight">
                Dr. Julian Sterling
              </h2>
              <div className="space-y-6 font-body text-on-surface-variant text-lg leading-relaxed">
                <p className="italic font-light">
                  &ldquo;Dentistry is not merely a procedural science; it is an
                  architectural discipline devoted to the restoration of human
                  confidence.&rdquo;
                </p>
                <p>
                  Dr. Sterling approaches oral health with the rigorous scrutiny
                  of an academic and the refined touch of an artisan. With over
                  a decade and a half of specialized experience in restorative
                  and cosmetic dentistry, his philosophy centers on minimally
                  invasive techniques that yield maximum aesthetic longevity.
                </p>
              </div>
              <div className="pt-6">
                <button className="text-primary font-label font-semibold hover:text-primary-container transition-colors inline-flex items-center gap-2 group">
                  Read Full Biography
                  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-surface-container-low/40 py-24" id="reviews">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-headline text-4xl text-on-surface">
                Patient Testimonials
              </h2>
              <p className="font-body text-on-surface-variant max-w-2xl mx-auto">
                Reflections from those who have experienced our standard of
                care.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Review 1 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl flex flex-col space-y-6 ghost-border shadow-sm">
                <div className="flex text-tertiary space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-on-surface-variant italic flex-grow">
                  &ldquo;The level of precision and care at Alexandria Dental is
                  unparalleled. Dr. Sterling transformed my smile with a
                  meticulous approach that made me feel completely at ease.&rdquo;
                </p>
                <div className="font-label text-sm font-semibold text-on-surface">
                  &mdash; Eleanor
                </div>
              </div>
              {/* Review 2 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl flex flex-col space-y-6 ghost-border shadow-sm">
                <div className="flex text-tertiary space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-on-surface-variant italic flex-grow">
                  &ldquo;A truly high-end experience from the moment you walk in.
                  The staff is professional, and the attention to detail during my
                  restorative procedure was remarkable.&rdquo;
                </p>
                <div className="font-label text-sm font-semibold text-on-surface">
                  &mdash; Thomas
                </div>
              </div>
              {/* Review 3 */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl flex flex-col space-y-6 ghost-border shadow-sm">
                <div className="flex text-tertiary space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body text-on-surface-variant italic flex-grow">
                  &ldquo;I appreciate the scholarly approach to dentistry here.
                  Everything was explained thoroughly, and the results of my
                  cosmetic work exceeded my highest expectations.&rdquo;
                </p>
                <div className="font-label text-sm font-semibold text-on-surface">
                  &mdash; Sophia
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Availability & Booking Form (Bento Grid) */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-24" id="schedule">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Bento: Booking CTA */}
            <div className="lg:col-span-7 bg-surface-container-low rounded-3xl p-12 md:p-16 flex flex-col justify-center text-left space-y-6 shadow-sm border border-outline-variant/10">
              <span className="text-tertiary font-label uppercase tracking-widest text-xs font-semibold">
                Begin Curation
              </span>
              <h2 className="font-headline text-4xl md:text-5xl text-on-surface leading-tight font-medium">
                Ready for a Radiant Smile?
              </h2>
              <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed">
                Your journey toward exceptional oral health and a confident
                smile begins with a single conversation. Join our community of
                patients who value precision, artistry, and scholarly care.
              </p>
              <div className="pt-4">
                <Link
                  href="/book"
                  className="inline-flex btn-primary px-8 py-4 rounded-full font-label font-semibold text-base shadow-sm transition-transform active:scale-95 hover:opacity-90"
                >
                  Book Your Appointment
                </Link>
              </div>
            </div>

            {/* Right Bento: Doctor Timings & Hours */}
            <div className="lg:col-span-5 bg-surface-container-low rounded-3xl p-12 flex flex-col justify-between space-y-8 shadow-sm border border-outline-variant/10">
              <div>
                <span className="text-tertiary font-label uppercase tracking-widest text-xs font-semibold">
                  Dossier Hours
                </span>
                <h2 className="font-headline text-3xl text-on-surface leading-tight mt-2 mb-4 font-medium">
                  Curation Timings
                </h2>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Our specialists are available for consults and structural refinements during these designated curation hours:
                </p>
              </div>

              {/* Weekly Timings Table */}
              <div className="space-y-3 font-body text-sm text-on-surface">
                <div className="flex justify-between items-center pb-2 border-b border-outline-variant/15">
                  <span className="font-semibold">Monday</span>
                  <span className="text-on-surface-variant">09:00 AM &ndash; 04:00 PM</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-outline-variant/15">
                  <span className="font-semibold">Tuesday</span>
                  <span className="text-on-surface-variant">10:00 AM &ndash; 06:00 PM</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-outline-variant/15">
                  <span className="font-semibold">Wednesday</span>
                  <span className="text-on-surface-variant">09:00 AM &ndash; 05:00 PM</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-outline-variant/15">
                  <span className="font-semibold">Thursday</span>
                  <span className="text-on-surface-variant">10:00 AM &ndash; 06:00 PM</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-outline-variant/15">
                  <span className="font-semibold">Friday</span>
                  <span className="text-on-surface-variant">08:00 AM &ndash; 03:00 PM</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-outline-variant/15">
                  <span className="font-semibold">Saturday</span>
                  <span className="text-on-surface-variant">09:00 AM &ndash; 01:00 PM</span>
                </div>
                <div className="flex justify-between items-center text-tertiary">
                  <span className="font-semibold">Sunday</span>
                  <span className="italic font-medium">By Dossier Request Only</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
