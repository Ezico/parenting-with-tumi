"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Instagram,
  Linkedin,
  Menu,
  X,
  Cookie,
  Settings,
  Shield,
  Eye,
} from "lucide-react";
import { useState } from "react";

export default function CookiePolicyPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Cookie className="h-10 w-10 text-brand-green" />
          </div>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl text-slate-gray mb-6">
            Cookies{" "}
            <span className="text-brand-green relative">
              Policy
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-gray/80 max-w-2xl mx-auto leading-relaxed">
            Understanding how we use cookies to enhance your experience and
            protect your privacy.
          </p>
          <p className="text-sm text-slate-gray/60 mt-4">
            Last updated: January 2025
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent"></div>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Overview Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Settings,
                title: "Essential Cookies",
                description:
                  "Necessary cookies that enable basic website functionality and security features.",
              },
              {
                icon: Eye,
                title: "Analytics Cookies",
                description:
                  "Help us understand how visitors interact with our website to improve user experience.",
              },
              {
                icon: Shield,
                title: "Your Control",
                description:
                  "You have full control over cookie preferences and can opt-out at any time.",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="p-6 border-2 border-brand-green/10 hover:border-brand-green/20 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-6 w-6 text-brand-green" />
                </div>
                <h3 className="font-serif font-bold text-lg text-slate-gray mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-gray/70 text-sm">{item.description}</p>
              </Card>
            ))}
          </div>

          {/* Cookie Policy Content */}
          <div className="space-y-12">
            {/* What Are Cookies */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                What Are Cookies?
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  Cookies are small text files that are placed on your computer
                  or mobile device when you visit a website. They are widely
                  used to make websites work more efficiently and provide
                  information to website owners.
                </p>
                <p className="text-slate-gray/80">
                  Cookies help us understand how you use our website, remember
                  your preferences, and provide you with a personalized
                  experience. They also help us improve our services and ensure
                  our website functions properly.
                </p>
              </div>
            </Card>

            {/* Types of Cookies We Use */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Types of Cookies We Use
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Essential Cookies
                  </h3>
                  <p className="text-slate-gray/80 mb-2">
                    These cookies are necessary for the website to function
                    properly and cannot be disabled:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                    <li>
                      <strong>Session cookies:</strong> Keep you logged in
                      during your visit
                    </li>
                    <li>
                      <strong>Security cookies:</strong> Protect against fraud
                      and ensure secure connections
                    </li>
                    <li>
                      <strong>Functionality cookies:</strong> Remember your
                      preferences and settings
                    </li>
                    <li>
                      <strong>Load balancing cookies:</strong> Ensure optimal
                      website performance
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Analytics Cookies
                  </h3>
                  <p className="text-slate-gray/80 mb-2">
                    These cookies help us understand how visitors use our
                    website:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                    <li>
                      <strong>Google Analytics:</strong> Tracks page views, user
                      behavior, and traffic sources
                    </li>
                    <li>
                      <strong>Performance cookies:</strong> Monitor website
                      speed and functionality
                    </li>
                    <li>
                      <strong>User experience cookies:</strong> Help us improve
                      navigation and content
                    </li>
                  </ul>
                  <p className="text-slate-gray/80 mt-2 text-sm">
                    <em>
                      Note: All analytics data is anonymized and cannot be used
                      to identify individual users.
                    </em>
                  </p>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Marketing Cookies
                  </h3>
                  <p className="text-slate-gray/80 mb-2">
                    These cookies are used to deliver relevant content and track
                    marketing effectiveness:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                    <li>
                      <strong>Social media cookies:</strong> Enable sharing on
                      social platforms
                    </li>
                    <li>
                      <strong>Advertising cookies:</strong> Show relevant ads
                      based on your interests
                    </li>
                    <li>
                      <strong>Conversion tracking:</strong> Measure the
                      effectiveness of our marketing campaigns
                    </li>
                  </ul>
                  <p className="text-slate-gray/80 mt-2 text-sm">
                    <em>
                      Note: You can opt-out of marketing cookies without
                      affecting website functionality.
                    </em>
                  </p>
                </div>
              </div>
            </Card>

            {/* Third-Party Cookies */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Third-Party Cookies
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  Some cookies on our website are set by third-party services we
                  use to enhance your experience:
                </p>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-slate-gray mb-2">
                      Google Analytics
                    </h4>
                    <p className="text-slate-gray/80 text-sm">
                      Helps us understand website usage and improve user
                      experience.
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-green hover:underline ml-1"
                      >
                        View Google's Privacy Policy
                      </a>
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-gray mb-2">
                      Social Media Platforms
                    </h4>
                    <p className="text-slate-gray/80 text-sm">
                      Enable social sharing and embedded content from Instagram,
                      LinkedIn, and other platforms.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-gray mb-2">
                      Payment Processors
                    </h4>
                    <p className="text-slate-gray/80 text-sm">
                      Secure payment processing through trusted third-party
                      providers like Stripe or PayPal.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Managing Your Cookie Preferences */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Managing Your Cookie Preferences
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Browser Settings
                  </h3>
                  <p className="text-slate-gray/80 mb-4">
                    You can control cookies through your browser settings.
                    Here's how to manage cookies in popular browsers:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                    <li>
                      <strong>Chrome:</strong> Settings → Privacy and Security →
                      Cookies and other site data
                    </li>
                    <li>
                      <strong>Firefox:</strong> Settings → Privacy & Security →
                      Cookies and Site Data
                    </li>
                    <li>
                      <strong>Safari:</strong> Preferences → Privacy → Manage
                      Website Data
                    </li>
                    <li>
                      <strong>Edge:</strong> Settings → Cookies and site
                      permissions → Cookies and site data
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Cookie Consent Banner
                  </h3>
                  <p className="text-slate-gray/80">
                    When you first visit our website, you'll see a cookie
                    consent banner where you can:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4 mt-2">
                    <li>Accept all cookies</li>
                    <li>Reject non-essential cookies</li>
                    <li>Customize your cookie preferences</li>
                    <li>Learn more about each cookie type</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Opt-Out Options
                  </h3>
                  <p className="text-slate-gray/80">
                    You can opt-out of specific tracking services:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4 mt-2">
                    <li>
                      <strong>Google Analytics:</strong>
                      <a
                        href="https://tools.google.com/dlpage/gaoptout"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-green hover:underline ml-1"
                      >
                        Google Analytics Opt-out Browser Add-on
                      </a>
                    </li>
                    <li>
                      <strong>General advertising:</strong>
                      <a
                        href="http://www.aboutads.info/choices/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-green hover:underline ml-1"
                      >
                        Digital Advertising Alliance Opt-out
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Impact of Disabling Cookies */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Impact of Disabling Cookies
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  While you can disable cookies, doing so may affect your
                  experience on our website:
                </p>
                <div className="grid md:grid-cols-2 gap-6 mt-4">
                  <div>
                    <h4 className="font-bold text-slate-gray mb-2">
                      Essential Cookies Disabled:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-slate-gray/80 text-sm ml-4">
                      <li>Login functionality may not work</li>
                      <li>Form submissions may fail</li>
                      <li>Security features may be compromised</li>
                      <li>Website performance may be affected</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-gray mb-2">
                      Analytics Cookies Disabled:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-slate-gray/80 text-sm ml-4">
                      <li>We can't improve user experience</li>
                      <li>Website optimization is limited</li>
                      <li>Content personalization is reduced</li>
                      <li>No impact on core functionality</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            {/* Data Retention */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Data Retention
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  Different types of cookies are stored for different periods:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>
                    <strong>Session cookies:</strong> Deleted when you close
                    your browser
                  </li>
                  <li>
                    <strong>Persistent cookies:</strong> Stored for up to 2
                    years or until manually deleted
                  </li>
                  <li>
                    <strong>Analytics cookies:</strong> Typically stored for 2
                    years
                  </li>
                  <li>
                    <strong>Marketing cookies:</strong> Usually stored for 30-90
                    days
                  </li>
                </ul>
                <p className="text-slate-gray/80 mt-4">
                  You can delete cookies at any time through your browser
                  settings, and we regularly review and clean up unnecessary
                  cookie data.
                </p>
              </div>
            </Card>

            {/* Updates to This Policy */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Updates to This Policy
              </h2>
              <p className="text-slate-gray/80">
                We may update this Cookie Policy from time to time to reflect
                changes in our practices or for legal, operational, or
                regulatory reasons. We will notify you of any significant
                changes by posting the updated policy on our website and
                updating the "Last updated" date at the top of this page.
              </p>
            </Card>

            {/* Contact Information */}
            <Card className="p-8 border-2 border-brand-green/10 bg-gradient-to-br from-brand-green/5 to-brand-gold/5">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Questions About Cookies
              </h2>
              <p className="text-slate-gray/80 mb-4">
                If you have any questions about our use of cookies or this
                Cookie Policy, please contact us:
              </p>
              <div className="space-y-2 text-slate-gray/80">
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:hello@parentingwithtumi.com"
                    className="text-brand-green hover:underline"
                  >
                    hello@parentingwithtumi.com
                  </a>
                </p>
                {/* <p>
                  <strong>Phone:</strong> +1 (555) 123-4567
                </p> */}
              </div>
              <div className="mt-6">
                <Button
                  size="lg"
                  className="bg-[#568203] hover:bg-[#568203]/90 text-white px-8 py-3 font-bold rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <a href="/contact">Contact Us</a>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
