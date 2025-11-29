"use client";

import { Button } from "@/components/ui/button";
import { Instagram, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function Header({
  isMenuOpen,
  setIsMenuOpen,
}: {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-green/10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-300"
          >
            <div className="w-12 h-12 bg-brand-green rounded-xl flex items-center justify-center">
              <img
                src="/images/logo.jpg"
                alt="ParentingWithTumi Logo"
                className="w-8 h-8"
              />
            </div>
            <div>
              <h1 className="font-serif font-bold text-xl text-slate-gray">
                ParentingWithTumi
              </h1>
              <p className="text-xs text-slate-gray/60">
                Confident • Connected • Calm
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`transition-colors duration-300 font-medium ${
                isActive("/")
                  ? "text-brand-green font-bold"
                  : "text-slate-gray hover:text-brand-green"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`transition-colors duration-300 font-medium ${
                isActive("/about")
                  ? "text-brand-green font-bold"
                  : "text-slate-gray hover:text-brand-green"
              }`}
            >
              About
            </Link>
            <Link
              href="/events"
              className={`transition-colors duration-300 font-medium ${
                isActive("/events")
                  ? "text-brand-green font-bold"
                  : "text-slate-gray hover:text-brand-green"
              }`}
            >
              Events
            </Link>
            <Link
              href="/services"
              className={`transition-colors duration-300 ${
                isActive("/services")
                  ? "text-brand-green font-bold"
                  : "text-slate-gray hover:text-brand-green"
              }`}
            >
              Services
            </Link>
            <Link
              href="/courses"
              className={`transition-colors duration-300 font-medium ${
                isActive("/courses")
                  ? "text-brand-green font-bold"
                  : "text-slate-gray hover:text-brand-green"
              }`}
            >
              Courses
            </Link>
            <Link
              href="/blog"
              className={`transition-colors duration-300 font-medium ${
                isActive("/blog")
                  ? "text-brand-green font-bold"
                  : "text-slate-gray hover:text-brand-green"
              }`}
            >
              Blog
            </Link>
            <Link href="/contact">
              <Button
                size="sm"
                className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-2 font-bold rounded-full transition-all duration-300 hover:scale-105"
              >
                Book Session
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-slate-gray hover:text-brand-green transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-brand-green/10">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/"
                className={`transition-colors duration-300 font-medium py-2 ${
                  isActive("/")
                    ? "text-brand-green font-bold"
                    : "text-slate-gray hover:text-brand-green"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`transition-colors duration-300 font-medium py-2 ${
                  isActive("/about")
                    ? "text-brand-green font-bold"
                    : "text-slate-gray hover:text-brand-green"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/events"
                className={`transition-colors duration-300 font-medium py-2 ${
                  isActive("/events")
                    ? "text-brand-green font-bold"
                    : "text-slate-gray hover:text-brand-green"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Events
              </Link>
              <Link
                href="/services"
                className={`transition-colors duration-300 py-2 ${
                  isActive("/services")
                    ? "text-brand-green font-bold"
                    : "text-slate-gray hover:text-brand-green"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/courses"
                className={`transition-colors duration-300 font-medium py-2 ${
                  isActive("/courses")
                    ? "text-brand-green font-bold"
                    : "text-slate-gray hover:text-brand-green"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Courses
              </Link>
              <Link
                href="/blog"
                className={`transition-colors duration-300 font-medium py-2 ${
                  isActive("/blog")
                    ? "text-brand-green font-bold"
                    : "text-slate-gray hover:text-brand-green"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              <Link href="/contact">
                <Button
                  size="sm"
                  className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-2 font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg w-fit"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Book Session
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 bg-slate-gray relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-gray via-slate-gray to-slate-gray/90"></div>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-brand-gold rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-10">
          {/* Brand Section */}
          <div className="text-center md:text-left space-y-6">
            <h3 className="font-serif font-bold text-2xl md:text-3xl text-white">
              ParentingWithTumi
            </h3>
            <p className="text-white/80 text-base leading-relaxed">
              Empowering parents to build stronger, more connected families
              through compassionate coaching and evidence-based strategies.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              <a
                href="https://instagram.com/parentingwithtumi"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-brand-green transition-all duration-300 hover:scale-110 transform-gpu border border-white/20 hover:border-brand-green"
                aria-label="Follow ParentingWithTumi on Instagram"
              >
                <Instagram className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              </a>
              <a
                href="https://www.linkedin.com/in/tunmike-quadri-b6821b1a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-brand-green transition-all duration-300 hover:scale-110 transform-gpu border border-white/20 hover:border-brand-green"
                aria-label="Connect with ParentingWithTumi on LinkedIn"
              >
                <Linkedin className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left space-y-6">
            <h4 className="font-serif font-bold text-lg text-white">
              Quick Links
            </h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Events", href: "/events" },
                { name: "Services", href: "/services" },
                { name: "Courses", href: "/courses" },
                { name: "Blog", href: "/blog" },
                { name: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors duration-300 hover:underline underline-offset-4 text-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left space-y-6">
            <h4 className="font-serif font-bold text-lg text-white">
              Get in Touch
            </h4>
            <div className="space-y-3 text-white/70 text-base">
              <p>hello@parentingwithtumi.com</p>
              <p className="text-sm">Available Mon-Fri, 9AM-5PM EST</p>
            </div>
            <Link href="/contact" className="inline-block">
              <Button className="bg-[#568203] hover:bg-[#568203]/90 text-white px-6 py-3 font-bold rounded-xl transition-all duration-300 hover:scale-105 text-base">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm text-center sm:text-left">
              © {currentYear} ParentingWithTumi. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link
                href="/privacy"
                className="text-white/60 hover:text-white transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-white/60 hover:text-white transition-colors duration-300"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookies"
                className="text-white/60 hover:text-white transition-colors duration-300"
              >
                Cookies Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
