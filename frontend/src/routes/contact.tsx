import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20">
        {/* Header */}
        <section className="border-b border-slate-200 bg-white">
          <Container>
            <div className="py-14 sm:py-18 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
                <MessageSquare className="h-3.5 w-3.5" />
                Get in Touch
              </div>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                We're Here to Help Your Journey
              </h1>

              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                Have questions about an upcoming tour, need custom itinerary guidance, or represent a local Ethiopian travel agency? Reach out to our local team in Addis Ababa.
              </p>
            </div>
          </Container>
        </section>

        <Container>
          <div className="py-12 sm:py-16">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
              {/* Contact details */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Contact Information
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Our team is based locally in Ethiopia and ready to assist you.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <MapPin className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Addis Ababa Hub
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Bole Sub-City, Namibia Street<br />
                        Addis Ababa, Ethiopia
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Phone className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Direct Phone / WhatsApp
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        +251 900 000 000
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        English, Amharic & Afaan Oromoo support
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Mail className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Email Support
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        support@ethiotravel.com
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Inquiries answered within 24 hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Clock className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Office Hours
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Monday – Saturday: 8:30 AM – 6:30 PM (EAT)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Inquiry Form */}
              <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900">
                  Send a Message
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Fill out the form below and one of our travel advisors will get back to you shortly.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-teal-600" />
                    <h3 className="mt-3 text-lg font-bold text-slate-900">
                      Message Received!
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Thank you for contacting EthioTravel Hub. We have received your inquiry and will respond within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Abebe Bikila"
                        className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 min-h-12 w-full rounded-xl border border-slate-300 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        Subject / Topic
                      </label>
                      <select
                        id="contact-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      >
                        <option value="">Select an inquiry type</option>
                        <option value="tour-inquiry">Tour booking question</option>
                        <option value="custom-trip">Custom / private group itinerary</option>
                        <option value="agency-partner">Agency partnership application</option>
                        <option value="feedback">General inquiry or feedback</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us what dates or destinations you are considering..."
                        className="mt-2 w-full rounded-xl border border-slate-300 p-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full flex items-center justify-center gap-2">
                      <Send className="h-4 w-4" />
                      Send Message
                    </Button>
                  </form>
                )}
              </section>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

