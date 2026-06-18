"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  serviceCategory: string;
  specialist: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  date?: string;
}

export default function BookPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    serviceCategory: "general",
    specialist: "any",
    notes: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleRadioChange = (name: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateStep1 = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }
    if (!formData.date) {
      newErrors.date = "Preferred date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleConfirm = () => {
    // Save to state or send to backend
    setShowSuccess(true);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto flex-grow flex flex-col justify-center">
        {step === 1 ? (
          <div className="grid lg:grid-cols-12 gap-16 items-start w-full">
            {/* Left Column: Form Area */}
            <div className="lg:col-span-7 xl:col-span-6 xl:col-start-2 pt-8">
              {/* Header */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <span className="h-[1px] w-8 bg-tertiary"></span>
                  <span className="font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold">
                    Step 1 of 2
                  </span>
                  <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant/70">
                    &mdash; Basic Information
                  </span>
                </div>
                <h1 className="font-display text-5xl md:text-6xl text-on-surface leading-tight tracking-tight mb-4">
                  Curate Your <br />
                  Experience.
                </h1>
                <p className="font-body text-lg text-on-surface-variant max-w-md leading-relaxed">
                  Please provide your details below to begin drafting your
                  appointment dossier with our specialists.
                </p>
              </div>

              {/* Form Wrapper */}
              <div className="bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-[0_24px_40px_-12px_rgba(27,28,29,0.04)] ring-1 ring-surface-container-high/50">
                <form onSubmit={handleContinue} className="space-y-8">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label
                      className="block font-label text-sm font-medium text-on-surface"
                      htmlFor="fullName"
                    >
                      Full Name
                    </label>
                    <input
                      className={`w-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/40 rounded-lg py-3 px-4 outline-none ring-1 transition-all duration-300 font-body ${
                        errors.fullName
                          ? "ring-error focus:ring-error focus:ring-2"
                          : "ring-outline-variant/20 focus:ring-2 focus:ring-primary"
                      }`}
                      id="fullName"
                      name="fullName"
                      placeholder="Jane Doe"
                      type="text"
                      value={formData.fullName}
                      onChange={handleInputChange}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-error font-body mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Contact Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label
                        className="block font-label text-sm font-medium text-on-surface"
                        htmlFor="email"
                      >
                        Email Address
                      </label>
                      <input
                        className={`w-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/40 rounded-lg py-3 px-4 outline-none ring-1 transition-all duration-300 font-body ${
                          errors.email
                            ? "ring-error focus:ring-error focus:ring-2"
                            : "ring-outline-variant/20 focus:ring-2 focus:ring-primary"
                        }`}
                        id="email"
                        name="email"
                        placeholder="jane@example.com"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                      {errors.email && (
                        <p className="text-xs text-error font-body mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label
                        className="block font-label text-sm font-medium text-on-surface"
                        htmlFor="phone"
                      >
                        Phone Number
                      </label>
                      <input
                        className={`w-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/40 rounded-lg py-3 px-4 outline-none ring-1 transition-all duration-300 font-body ${
                          errors.phone
                            ? "ring-error focus:ring-error focus:ring-2"
                            : "ring-outline-variant/20 focus:ring-2 focus:ring-primary"
                        }`}
                        id="phone"
                        name="phone"
                        placeholder="+91"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                      {errors.phone && (
                        <p className="text-xs text-error font-body mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Date Picker */}
                  <div className="space-y-2">
                    <label
                      className="block font-label text-sm font-medium text-on-surface"
                      htmlFor="date"
                    >
                      Preferred Date
                    </label>
                    <div className="relative group">
                      <input
                        className={`w-full bg-surface-container-lowest text-on-surface rounded-lg py-3 pl-12 pr-4 outline-none ring-1 transition-all duration-300 font-body cursor-pointer ${
                          errors.date
                            ? "ring-error focus:ring-error focus:ring-2"
                            : "ring-outline-variant/20 focus:ring-2 focus:ring-primary"
                        }`}
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleInputChange}
                      />
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50 group-focus-within:text-primary transition-colors z-0">
                        calendar_month
                      </span>
                    </div>
                    {errors.date && (
                      <p className="text-xs text-error font-body mt-1">
                        {errors.date}
                      </p>
                    )}
                    <p className="font-body text-xs text-on-surface-variant/65 mt-2">
                      Our concierge will contact you to confirm the exact time
                      slot.
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-10 mt-10 flex flex-col-reverse md:flex-row items-center justify-between gap-6 relative">
                    <Link
                      className="font-label text-sm font-medium text-on-surface-variant hover:text-primary transition-colors duration-200 underline decoration-transparent hover:decoration-primary/30 underline-offset-4 w-full md:w-auto text-center"
                      href="/"
                    >
                      Back to Home
                    </Link>
                    <button
                      className="w-full md:w-auto bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-sm font-semibold py-4 px-10 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                      type="submit"
                    >
                      Continue to Step 2
                      <span className="material-symbols-outlined text-sm">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right Column: Editorial Imagery */}
            <div className="hidden lg:block lg:col-span-5 xl:col-span-4 sticky top-40 h-[700px] rounded-2xl overflow-hidden group shadow-xl">
              <div className="relative w-full h-full">
                <Image
                  fill
                  priority
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_k0Qdq04ZzMNLVEecSnnkSAtk24pMaALhG8ccGgFoNQ3dlADHhleHfzzIcxLLqWXQOJenl4QeMqBFVPKLl3pX1_STejs6_6sQemFfXMwYXXrn_KQDmPcHJvQdOvLc_lYUSIOAF9dcO8UL-WqkoNAIvmoBa7ivGVuU0GZklC1eAhl6GeyWi0CM768PPnWZMOgEW4aHIkvtIUNJSVTOgaGIRNnhIz8X2fC6sL8c8DWWovDN_5jafYxVAjBtCRNjkypeVaNcqG5DNBwN"
                  alt="Architectural photograph of a modern, minimalist dental clinic interior"
                  sizes="33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 w-full p-10">
                  <div className="bg-surface-container-lowest/10 backdrop-blur-md rounded-xl p-6 ring-1 ring-surface-container-lowest/20">
                    <span className="material-symbols-outlined text-tertiary mb-4">
                      format_quote
                    </span>
                    <p className="font-display text-xl text-surface-container-lowest leading-snug mb-4 italic">
                      &ldquo;The pursuit of oral perfection is an art form. Every
                      detail curated, every interaction elevated.&rdquo;
                    </p>
                    <p className="font-label text-xs uppercase tracking-widest text-surface-variant/85 font-medium">
                      Dr. Alistair Vance, Lead Archivist
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto w-full pt-8">
            {/* Header & Progress */}
            <header className="space-y-6 max-w-2xl mb-12">
              <div className="flex items-center space-x-4 text-on-surface-variant/75 font-label text-xs tracking-widest uppercase font-semibold">
                <span>Step 1</span>
                <div className="h-px w-8 bg-outline-variant/30"></div>
                <span className="text-primary font-bold">
                  Step 2 of 2: Selection &amp; Details
                </span>
              </div>
              <h1 className="font-headline text-4xl md:text-5xl leading-tight text-on-surface">
                Curating your experience.
              </h1>
              <p className="text-on-surface-variant text-lg leading-relaxed max-w-xl">
                Please provide us with the final details to ensure your visit is
                prepared to our highest standards.
              </p>
            </header>

            {/* Form Area */}
            <div className="space-y-16 bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-[0_24px_40px_-12px_rgba(27,28,29,0.04)] ring-1 ring-surface-container-high/50">
              {/* Service Category Section */}
              <section className="space-y-8">
                <h2 className="font-headline text-2xl text-on-surface border-b border-surface-container-high pb-4">
                  Service Category
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <label className="card-radio cursor-pointer relative group block">
                    <input
                      type="radio"
                      className="sr-only"
                      name="serviceCategory"
                      value="general"
                      checked={formData.serviceCategory === "general"}
                      onChange={() =>
                        handleRadioChange("serviceCategory", "general")
                      }
                    />
                    <div className="h-full bg-surface-container-low rounded-xl p-6 transition-all-custom group-hover:bg-surface-container-high/60 border border-transparent">
                      <div className="flex justify-between items-start mb-4">
                        <span className="material-symbols-outlined text-3xl text-on-surface-variant radio-icon transition-colors duration-300">
                          dentistry
                        </span>
                      </div>
                      <h3 className="font-headline text-lg text-on-surface mb-2 font-medium">
                        General Dentistry
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        Comprehensive examinations, hygiene, and foundational
                        oral care.
                      </p>
                    </div>
                  </label>

                  <label className="card-radio cursor-pointer relative group block">
                    <input
                      type="radio"
                      className="sr-only"
                      name="serviceCategory"
                      value="cosmetic"
                      checked={formData.serviceCategory === "cosmetic"}
                      onChange={() =>
                        handleRadioChange("serviceCategory", "cosmetic")
                      }
                    />
                    <div className="h-full bg-surface-container-low rounded-xl p-6 transition-all-custom group-hover:bg-surface-container-high/60 border border-transparent">
                      <div className="flex justify-between items-start mb-4">
                        <span className="material-symbols-outlined text-3xl text-on-surface-variant radio-icon transition-colors duration-300">
                          auto_awesome
                        </span>
                      </div>
                      <h3 className="font-headline text-lg text-on-surface mb-2 font-medium">
                        Cosmetic Dentistry
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        Veneers, whitening, and aesthetic refinements for a
                        curated smile.
                      </p>
                    </div>
                  </label>

                  <label className="card-radio cursor-pointer relative group block">
                    <input
                      type="radio"
                      className="sr-only"
                      name="serviceCategory"
                      value="orthodontics"
                      checked={formData.serviceCategory === "orthodontics"}
                      onChange={() =>
                        handleRadioChange("serviceCategory", "orthodontics")
                      }
                    />
                    <div className="h-full bg-surface-container-low rounded-xl p-6 transition-all-custom group-hover:bg-surface-container-high/60 border border-transparent">
                      <div className="flex justify-between items-start mb-4">
                        <span className="material-symbols-outlined text-3xl text-on-surface-variant radio-icon transition-colors duration-300">
                          align_horizontal_center
                        </span>
                      </div>
                      <h3 className="font-headline text-lg text-on-surface mb-2 font-medium">
                        Orthodontics
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        Structural alignment and advanced corrective therapies.
                      </p>
                    </div>
                  </label>
                </div>
              </section>

              {/* Preferred Specialist Section */}
              <section className="space-y-8">
                <div className="flex items-baseline justify-between border-b border-surface-container-high pb-4">
                  <h2 className="font-headline text-2xl text-on-surface">
                    Preferred Specialist
                  </h2>
                  <span className="text-xs text-on-surface-variant/75 font-label tracking-wide uppercase font-semibold">
                    Optional
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {/* Any Specialist */}
                  <label className="specialist-radio cursor-pointer group block">
                    <input
                      type="radio"
                      className="sr-only"
                      name="specialist"
                      value="any"
                      checked={formData.specialist === "any"}
                      onChange={() => handleRadioChange("specialist", "any")}
                    />
                    <div className="flex flex-col items-center text-center p-6 bg-surface-container-low rounded-xl h-full transition-all-custom border border-outline-variant/15 group-hover:bg-surface-container-high/60">
                      <div className="w-20 h-20 rounded-full bg-surface-container-high/80 flex items-center justify-center mb-4 transition-all duration-300">
                        <span className="material-symbols-outlined text-3xl text-on-surface-variant">
                          groups
                        </span>
                      </div>
                      <h3 className="font-headline text-base text-on-surface mb-1 font-semibold">
                        First Available
                      </h3>
                      <p className="text-[10px] text-on-surface-variant/75 font-label tracking-wider uppercase">
                        Any Expert
                      </p>
                    </div>
                  </label>

                  {/* Dr. Julian Sterling */}
                  <label className="specialist-radio cursor-pointer group block">
                    <input
                      type="radio"
                      className="sr-only"
                      name="specialist"
                      value="julian"
                      checked={formData.specialist === "julian"}
                      onChange={() => handleRadioChange("specialist", "julian")}
                    />
                    <div className="flex flex-col items-center text-center p-6 bg-surface-container-low rounded-xl h-full transition-all-custom border border-outline-variant/15 group-hover:bg-surface-container-high/60">
                      <div className="w-20 h-20 rounded-full mb-4 overflow-hidden bg-surface-container-high relative">
                        <Image
                          fill
                          className="object-cover opacity-85 filter grayscale transition-all duration-500"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrl3A8Wxcpp2R3kJ73S4Nz94YxlzVzioQnRBzkIyFmpbDCG3756VgOEQazJzQ78XxLYQch5CaMXlpspD4vLYuhRi2JOXJDyd9uVW73_Hstzayejpja7msotDCAFHmuStbVaiNDMVsEfNOd-IbkoYBwKJus5X027K8efp7F5vc9ppIycGGFzeQZyOtqzgBROK2jG4YestgkSe3RPJVMfC_MEyniXKVF6w7yzn1SqmtQNjXQ4ztv-_e2Bghl_MosLPW15JiVqi-dSWwJ"
                          alt="Dr. Julian Sterling"
                          sizes="80px"
                        />
                      </div>
                      <h3 className="font-headline text-base text-on-surface mb-1 font-semibold">
                        Dr. Julian Sterling
                      </h3>
                      <p className="text-[10px] text-on-surface-variant/75 font-label tracking-wider uppercase">
                        Head of Cosmetic
                      </p>
                    </div>
                  </label>

                  {/* Dr. Elara Vance */}
                  <label className="specialist-radio cursor-pointer group block">
                    <input
                      type="radio"
                      className="sr-only"
                      name="specialist"
                      value="elara"
                      checked={formData.specialist === "elara"}
                      onChange={() => handleRadioChange("specialist", "elara")}
                    />
                    <div className="flex flex-col items-center text-center p-6 bg-surface-container-low rounded-xl h-full transition-all-custom border border-outline-variant/15 group-hover:bg-surface-container-high/60">
                      <div className="w-20 h-20 rounded-full mb-4 overflow-hidden bg-surface-container-high relative">
                        <Image
                          fill
                          className="object-cover opacity-85 filter grayscale transition-all duration-500"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV_LGGj6lKwVKtYQXPBNhJXlg5JhRhcLVeMaQ7fJtwAyR-DyBU6eaOeq7wLxnG7oEneiJb43YhgdP3jG8iTs6BXIl8MQLMMA-giHE4-hc4YMuIkaugnnV5rzyzSZD7eStnEWSIE_BbS6G59vjjrVVrGXvAr2RketrPo99NPYdd4MdpKiU7dSTiyEvr4CB3g7Qt2r_5lRzYPI1k0FSqKeZbHZIyZ4WLkb67ghzRUR2YnLILg-Zx0zUj4_l1Dbrh745q7RNL08Yr2-8a"
                          alt="Dr. Elara Vance"
                          sizes="80px"
                        />
                      </div>
                      <h3 className="font-headline text-base text-on-surface mb-1 font-semibold">
                        Dr. Elara Vance
                      </h3>
                      <p className="text-[10px] text-on-surface-variant/75 font-label tracking-wider uppercase">
                        Orthodontist
                      </p>
                    </div>
                  </label>

                  {/* Dr. Marcus Thorne */}
                  <label className="specialist-radio cursor-pointer group block">
                    <input
                      type="radio"
                      className="sr-only"
                      name="specialist"
                      value="marcus"
                      checked={formData.specialist === "marcus"}
                      onChange={() => handleRadioChange("specialist", "marcus")}
                    />
                    <div className="flex flex-col items-center text-center p-6 bg-surface-container-low rounded-xl h-full transition-all-custom border border-outline-variant/15 group-hover:bg-surface-container-high/60">
                      <div className="w-20 h-20 rounded-full mb-4 overflow-hidden bg-surface-container-high relative">
                        <Image
                          fill
                          className="object-cover opacity-85 filter grayscale transition-all duration-500"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbihqibh9NMLnUQpNihXGw6-blukUgNUwlatakGM97VgOYb5p2bYSs4NaTx4_hAJYTCCXh95TIGeLUzKHrmMT8_fhs5CtAush1RMI04Nh6CC8SmqxRgVQdPaulkwJiqMO6E92JZNAatL6TMrJJwIur8yK_fX8jvhqKX55pxT7wX1wrp0FqfERDKFWXnaXwI50EnYIJ6U8GWZ0_HxCQno_6JT736jvNZmqmSeJB8hSLLlN2KEoZnUSa1inNI6_XapCw84rP67gMi-tk"
                          alt="Dr. Marcus Thorne"
                          sizes="80px"
                        />
                      </div>
                      <h3 className="font-headline text-base text-on-surface mb-1 font-semibold">
                        Dr. Marcus Thorne
                      </h3>
                      <p className="text-[10px] text-on-surface-variant/75 font-label tracking-wider uppercase">
                        General Practice
                      </p>
                    </div>
                  </label>
                </div>
              </section>

              {/* Notes Section */}
              <section className="space-y-6">
                <h2 className="font-headline text-2xl text-on-surface border-b border-surface-container-high pb-4">
                  Notes for the Curator
                </h2>
                <div className="relative">
                  <label className="sr-only" htmlFor="notes">
                    Notes
                  </label>
                  <textarea
                    className="w-full bg-surface-container-low border border-outline-variant/15 rounded-xl px-6 py-5 text-on-surface font-body text-base placeholder-on-surface-variant/40 focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 resize-none shadow-sm"
                    id="notes"
                    name="notes"
                    placeholder="Briefly describe the primary reason for your visit or any specific concerns..."
                    rows={4}
                    value={formData.notes}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
              </section>

              {/* Actions Section */}
              <section className="pt-8 flex flex-col md:flex-row-reverse items-center justify-between gap-6 border-t border-surface-container-high">
                <button
                  onClick={handleConfirm}
                  className="w-full md:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-base font-semibold tracking-wide hover:opacity-90 transition-opacity shadow-sm active:scale-[0.98] cursor-pointer"
                  type="button"
                >
                  Confirm Appointment
                </button>
                <button
                  onClick={() => setStep(1)}
                  className="group flex items-center space-x-2 text-on-surface-variant hover:text-primary transition-colors duration-300 font-label text-sm tracking-wide bg-transparent border-none outline-none cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg transition-transform group-hover:-translate-x-1">
                    arrow_back
                  </span>
                  <span className="underline decoration-transparent group-hover:decoration-primary/30 underline-offset-4 transition-all">
                    Back to Step 1
                  </span>
                </button>
              </section>
            </div>
          </div>
        )}
      </main>
      <Footer />

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-on-background/40 backdrop-blur-md flex items-center justify-center z-[100] px-4">
          <div className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-8 md:p-12 shadow-[0_24px_50px_rgba(0,0,0,0.15)] ring-1 ring-outline-variant/10 text-center space-y-6 transform animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl font-bold">
                done
              </span>
            </div>
            <h2 className="font-headline text-3xl text-on-surface leading-tight font-bold">
              Appointment Dossier Confirmed
            </h2>
            <div className="font-body text-base text-on-surface-variant leading-relaxed space-y-4">
              <p>
                Thank you, <span className="font-semibold text-on-surface">{formData.fullName}</span>. Your appointment dossier has been submitted for curation.
              </p>
              <p>
                We have registered your preferred date as{" "}
                <span className="font-semibold text-on-surface">{formData.date}</span>.
              </p>
              <p>
                Our concierge will contact you at{" "}
                <span className="font-semibold text-on-surface">{formData.phone}</span> or via email at{" "}
                <span className="font-semibold text-on-surface">{formData.email}</span> to confirm your exact time slot and finalize your itinerary.
              </p>
            </div>
            <div className="pt-4">
              <button
                onClick={() => {
                  setShowSuccess(false);
                  router.push("/");
                }}
                className="w-full btn-primary px-8 py-3.5 rounded-full font-label font-semibold text-base shadow-sm transition-transform active:scale-95 cursor-pointer block"
              >
                Return to Home Page
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
