import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-high border-t border-surface-container-low mt-auto">
      <div className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <span className="font-headline text-xl font-bold text-primary tracking-tight">
            ALEXANDRIA DENTAL EXCELLENCE
          </span>
          <div className="font-body text-xs text-on-surface-variant mt-1 space-y-1">
            <p>123 Heritage Lane, Alexandria, VA</p>
            <p>info@alexandriadental.com | +91 98765 01990</p>
          </div>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 font-body text-sm text-on-surface-variant">
          <Link
            className="hover:text-primary underline decoration-primary/20 hover:decoration-primary/50 transition-all duration-200"
            href="#"
          >
            Privacy Policy
          </Link>
          <Link
            className="hover:text-primary underline decoration-primary/20 hover:decoration-primary/50 transition-all duration-200"
            href="#"
          >
            Terms of Service
          </Link>
          <Link
            className="hover:text-primary underline decoration-primary/20 hover:decoration-primary/50 transition-all duration-200"
            href="#"
          >
            Accessibility
          </Link>
          <Link
            className="hover:text-primary underline decoration-primary/20 hover:decoration-primary/50 transition-all duration-200"
            href="#"
          >
            Contact
          </Link>
        </nav>

        <div className="font-body text-xs text-on-surface-variant/70 text-center md:text-right">
          <p>© 2026 Alexandria Dental Excellence.</p>
          <p className="mt-1 italic">The Digital Curator of Oral Health.</p>
        </div>
      </div>
    </footer>
  );
}
