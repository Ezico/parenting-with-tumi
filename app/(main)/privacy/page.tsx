"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Instagram,
  Linkedin,
  Menu,
  X,
  Shield,
  Lock,
  Eye,
  FileText,
} from "lucide-react";
import { useState } from "react";

export default function PrivacyPolicyPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Shield className="h-10 w-10 text-brand-green" />
          </div>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl text-slate-gray mb-6">
            Privacy{" "}
            <span className="text-brand-green relative">
              Policy
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-gray/80 max-w-2xl mx-auto leading-relaxed">
            Your privacy and trust are fundamental to our relationship. Learn
            how we protect and handle your personal information.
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
                icon: Lock,
                title: "Data Security",
                description:
                  "Your information is encrypted and securely stored using industry-standard protocols.",
              },
              {
                icon: Eye,
                title: "Transparency",
                description:
                  "We clearly explain what data we collect, why we collect it, and how we use it.",
              },
              {
                icon: FileText,
                title: "Your Rights",
                description:
                  "You have full control over your data with rights to access, update, or delete it anytime.",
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

          {/* Privacy Policy Content */}
          <div className="space-y-12">
            {/* Information We Collect */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Information We Collect
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Personal Information
                  </h3>
                  <p className="text-slate-gray/80 mb-3">
                    When you book a session or contact us, we may collect:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                    <li>Name and contact information (email, phone number)</li>
                    <li>Information about your family and parenting goals</li>
                    <li>
                      Session notes and progress tracking (with your consent)
                    </li>
                    <li>
                      Payment information (processed securely through
                      third-party providers)
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Automatically Collected Information
                  </h3>
                  <p className="text-slate-gray/80 mb-3">
                    When you visit our website, we may automatically collect:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                    <li>IP address and browser information</li>
                    <li>Pages visited and time spent on our site</li>
                    <li>Referral sources and search terms used</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* How We Use Your Information */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                How We Use Your Information
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  We use your personal information to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>Provide personalized parenting coaching services</li>
                  <li>Schedule and manage your appointments</li>
                  <li>Communicate with you about your sessions and progress</li>
                  <li>
                    Send you relevant resources and updates (with your consent)
                  </li>
                  <li>Improve our services and website functionality</li>
                  <li>Comply with legal obligations and protect our rights</li>
                </ul>
              </div>
            </Card>

            {/* Information Sharing */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Information Sharing and Disclosure
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  We do not sell, trade, or rent your personal information. We
                  may share your information only in these limited
                  circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>
                    <strong>With your consent:</strong> When you explicitly
                    agree to share information
                  </li>
                  <li>
                    <strong>Service providers:</strong> Trusted third parties
                    who help us operate our business (payment processors,
                    scheduling tools)
                  </li>
                  <li>
                    <strong>Legal requirements:</strong> When required by law or
                    to protect our rights and safety
                  </li>
                  <li>
                    <strong>Business transfers:</strong> In the event of a
                    merger or acquisition (with continued privacy protection)
                  </li>
                </ul>
              </div>
            </Card>

            {/* Data Security */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Data Security
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  We implement appropriate security measures to protect your
                  personal information:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>
                    Limited access to personal information on a need-to-know
                    basis
                  </li>
                  <li>Secure storage and backup systems</li>
                </ul>
                <p className="text-slate-gray/80 mt-4">
                  While we strive to protect your information, no method of
                  transmission over the internet is 100% secure. We cannot
                  guarantee absolute security but are committed to protecting
                  your data.
                </p>
              </div>
            </Card>

            {/* Your Rights */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Your Privacy Rights
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>
                    <strong>Access:</strong> Request a copy of the personal
                    information we have about you
                  </li>
                  <li>
                    <strong>Update:</strong> Correct or update your personal
                    information
                  </li>
                  <li>
                    <strong>Delete:</strong> Request deletion of your personal
                    information (subject to legal requirements)
                  </li>
                  <li>
                    <strong>Opt-out:</strong> Unsubscribe from marketing
                    communications at any time
                  </li>
                  <li>
                    <strong>Portability:</strong> Request your data in a
                    portable format
                  </li>
                </ul>
                <p className="text-slate-gray/80 mt-4">
                  To exercise these rights, please contact us at{" "}
                  <a
                    href="mailto:hello@parentingwithtumi.com"
                    className="text-brand-green hover:underline"
                  >
                    hello@parentingwithtumi.com
                  </a>
                </p>
              </div>
            </Card>

            {/* Cookies and Tracking */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Cookies and Tracking Technologies
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  We use cookies and similar technologies to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>Remember your preferences and settings</li>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Improve our website functionality and user experience</li>
                </ul>
                <p className="text-slate-gray/80 mt-4">
                  You can control cookies through your browser settings.
                  However, disabling cookies may affect some website
                  functionality.
                </p>
              </div>
            </Card>

            {/* Children's Privacy */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Children's Privacy
              </h2>
              <p className="text-slate-gray/80">
                Our services are designed for parents and adults. We do not
                knowingly collect personal information from children under 13.
                If we become aware that we have collected information from a
                child under 13, we will take steps to delete such information
                promptly.
              </p>
            </Card>

            {/* Changes to Privacy Policy */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Changes to This Privacy Policy
              </h2>
              <p className="text-slate-gray/80">
                We may update this privacy policy from time to time. We will
                notify you of any material changes by posting the new policy on
                this page and updating the "Last updated" date. We encourage you
                to review this policy periodically.
              </p>
            </Card>

            {/* Contact Information */}
            <Card className="p-8 border-2 border-brand-green/10 bg-gradient-to-br from-brand-green/5 to-brand-gold/5">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Contact Us
              </h2>
              <p className="text-slate-gray/80 mb-4">
                If you have any questions about this privacy policy or our
                privacy practices, please contact us:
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
                {/* <p>
                  <strong>Address:</strong> ParentingWithTumi Privacy Team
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
