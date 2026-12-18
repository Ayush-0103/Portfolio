import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { useActiveSection } from "@/hooks/useScrollReveal";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const RESUME_PATH = "/Ayush_Saxena_Resume.pdf";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(navLinks.map((link) => link.href.slice(1)));

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        isScrolled
          ? "border-border bg-background/80 backdrop-blur-lg"
          : "border-transparent bg-transparent"
      )}
    >
      <nav className="section-container flex items-center justify-between !py-0 h-16">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="font-heading text-sm font-semibold tracking-[0.15em] text-foreground"
        >
          AYUSH SAXENA
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-200",
                  activeSection === link.href.slice(1)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-[1px] left-0 h-px w-full bg-primary transition-opacity duration-200",
                    activeSection === link.href.slice(1) ? "opacity-100" : "opacity-0"
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center lg:flex">
          <a
            href={RESUME_PATH}
            download="Ayush_Saxena_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/50 hover:text-primary"
          >
            <Download size={15} />
            Resume
          </a>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          className="rounded-lg p-2 text-foreground lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-border bg-background/95 backdrop-blur-lg transition-all duration-300 lg:hidden",
          isMobileMenuOpen ? "max-h-[28rem] opacity-100" : "pointer-events-none max-h-0 opacity-0"
        )}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200",
                  activeSection === link.href.slice(1)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-surface hover:text-foreground"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={RESUME_PATH}
              download="Ayush_Saxena_Resume.pdf"
              className="flex items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-sm font-medium text-primary-foreground"
            >
              <Download size={15} />
              Download Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
