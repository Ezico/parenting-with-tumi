"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Instagram,
  Linkedin,
  Menu,
  X,
  Scale,
  FileText,
  Users,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

export default function TermsOfServicePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-brand-green/5 via-white to-brand-gold/5">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Scale className="h-10 w-10 text-brand-green" />
          </div>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-6xl text-slate-gray mb-6">
            Terms of{" "}
            <span className="text-brand-green relative">
              Service
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-brand-green/30 rounded-full"></div>
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-gray/80 max-w-2xl mx-auto leading-relaxed">
            Clear guidelines for using our services and building a positive
            coaching relationship together.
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
                icon: FileText,
                title: "Clear Guidelines",
                description:
                  "Transparent terms that outline expectations and responsibilities for both parties.",
              },
              {
                icon: Users,
                title: "Mutual Respect",
                description:
                  "Building a professional relationship based on trust, respect, and collaboration.",
              },
              {
                icon: AlertCircle,
                title: "Important Policies",
                description:
                  "Key policies regarding cancellations, refunds, and service limitations.",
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

          {/* Terms of Service Content */}
          <div className="space-y-12">
            {/* Acceptance of Terms */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Acceptance of Terms
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  By accessing and using ParentingWithTumi's services, you
                  accept and agree to be bound by the terms and provision of
                  this agreement. If you do not agree to abide by the above,
                  please do not use this service.
                </p>
                <p className="text-slate-gray/80">
                  These terms apply to all visitors, users, and others who
                  access or use our services, including our website, coaching
                  sessions, workshops, and any related services.
                </p>
              </div>
            </Card>

            {/* Service Description */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Service Description
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  ParentingWithTumi provides:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>Individual parent coaching sessions</li>
                  <li>Group workshops and educational programs</li>
                  <li>Family assessment and goal-setting services</li>
                  <li>Educational resources and materials</li>
                  <li>Online content and community support</li>
                </ul>
                <p className="text-slate-gray/80 mt-4">
                  <strong>Important:</strong> Our services are educational and
                  supportive in nature. We do not provide therapy, medical
                  advice, or treatment for mental health conditions. If you need
                  therapeutic or medical intervention, we will provide
                  appropriate referrals.
                </p>
              </div>
            </Card>

            {/* User Responsibilities */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                User Responsibilities
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">As a client, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>
                    Provide accurate and complete information during intake and
                    sessions
                  </li>
                  <li>Attend scheduled sessions on time and prepared</li>
                  <li>
                    Respect the coach and other participants in group settings
                  </li>
                  <li>
                    Implement strategies and complete assignments between
                    sessions
                  </li>
                  <li>Communicate openly about challenges and progress</li>
                  <li>
                    Maintain confidentiality of other participants in group
                    settings
                  </li>
                  <li>Use services for lawful purposes only</li>
                </ul>
              </div>
            </Card>

            {/* Scheduling and Cancellation Policy */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Scheduling and Cancellation Policy
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Scheduling
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                    <li>
                      Sessions are scheduled by mutual agreement between coach
                      and client
                    </li>
                    <li>We will confirm all appointments via email or phone</li>
                    <li>
                      Virtual sessions require a stable internet connection and
                      private space
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Cancellation Policy
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                    <li>
                      <strong>24-hour notice:</strong> Full refund or
                      rescheduling available
                    </li>
                    <li>
                      <strong>Less than 24 hours:</strong> 50% of session fee
                      charged
                    </li>
                    <li>
                      <strong>No-show:</strong> Full session fee charged
                    </li>
                    <li>
                      <strong>Emergency situations:</strong> Handled on a
                      case-by-case basis
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-slate-gray mb-3">
                    Coach Cancellations
                  </h3>
                  <p className="text-slate-gray/80">
                    If we need to cancel a session, we will provide as much
                    notice as possible and offer rescheduling or a full refund.
                  </p>
                </div>
              </div>
            </Card>

            {/* Payment Terms */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Payment Terms
              </h2>
              <div className="space-y-4">
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>
                    Payment is due at the time of booking unless other
                    arrangements are made
                  </li>
                  <li>
                    We accept major credit cards, PayPal, and bank transfers
                  </li>
                  <li>
                    Package deals must be paid in full before the first session
                  </li>
                  <li>
                    Refunds are processed according to our cancellation policy
                  </li>
                  <li>Late payment fees may apply for overdue accounts</li>
                </ul>
                <p className="text-slate-gray/80 mt-4">
                  <strong>Refund Policy:</strong> Refunds for multi-session
                  packages are prorated based on completed sessions, minus a 10%
                  administrative fee.
                </p>
              </div>
            </Card>

            {/* Confidentiality */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Confidentiality
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  We maintain strict confidentiality regarding all client
                  information and session content. Information shared during
                  coaching sessions will not be disclosed to third parties
                  except:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>When required by law</li>
                  <li>When there is imminent danger to self or others</li>
                  <li>When child abuse or neglect is suspected</li>
                  <li>With your written consent</li>
                </ul>
                <p className="text-slate-gray/80 mt-4">
                  Session notes and records are kept secure and are destroyed
                  after 7 years in accordance with professional standards.
                </p>
              </div>
            </Card>

            {/* Limitations and Disclaimers */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Limitations and Disclaimers
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  <strong>Not Therapy:</strong> Our services are educational and
                  coaching-based, not therapeutic treatment. We do not diagnose,
                  treat, or cure any mental health conditions.
                </p>
                <p className="text-slate-gray/80">
                  <strong>No Guarantees:</strong> While we are committed to
                  providing quality services, we cannot guarantee specific
                  outcomes or results from coaching.
                </p>
                <p className="text-slate-gray/80">
                  <strong>Limitation of Liability:</strong> Our liability is
                  limited to the amount paid for services. We are not
                  responsible for indirect, incidental, or consequential
                  damages.
                </p>
                <p className="text-slate-gray/80">
                  <strong>Professional Boundaries:</strong> We maintain
                  professional boundaries and do not provide services outside
                  our scope of practice.
                </p>
              </div>
            </Card>

            {/* Intellectual Property */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Intellectual Property
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  All content, materials, and resources provided by
                  ParentingWithTumi are protected by copyright and other
                  intellectual property laws. You may:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>Use materials for personal, non-commercial purposes</li>
                  <li>Share resources with immediate family members</li>
                </ul>
                <p className="text-slate-gray/80 mt-4">You may not:</p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>Reproduce, distribute, or sell our materials</li>
                  <li>Use our content for commercial purposes</li>
                  <li>Modify or create derivative works</li>
                </ul>
              </div>
            </Card>

            {/* Termination */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Termination
              </h2>
              <div className="space-y-4">
                <p className="text-slate-gray/80">
                  Either party may terminate the coaching relationship at any
                  time with written notice. Reasons for termination may include:
                </p>
                <ul className="list-disc list-inside space-y-2 text-slate-gray/80 ml-4">
                  <li>Completion of agreed-upon goals</li>
                  <li>Lack of progress or engagement</li>
                  <li>Violation of these terms</li>
                  <li>Inappropriate behavior or communication</li>
                  <li>Non-payment of fees</li>
                </ul>
                <p className="text-slate-gray/80 mt-4">
                  Upon termination, any unused sessions in prepaid packages will
                  be refunded on a prorated basis, minus applicable fees.
                </p>
              </div>
            </Card>

            {/* Changes to Terms */}
            <Card className="p-8 border-2 border-brand-green/10">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Changes to Terms
              </h2>
              <p className="text-slate-gray/80">
                We reserve the right to modify these terms at any time. Changes
                will be posted on our website and communicated to active
                clients. Continued use of our services after changes constitutes
                acceptance of the new terms.
              </p>
            </Card>

            {/* Contact Information */}
            <Card className="p-8 border-2 border-brand-green/10 bg-gradient-to-br from-brand-green/5 to-brand-gold/5">
              <h2 className="font-serif font-bold text-2xl text-slate-gray mb-6">
                Questions About These Terms
              </h2>
              <p className="text-slate-gray/80 mb-4">
                If you have any questions about these terms of service, please
                contact us:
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
