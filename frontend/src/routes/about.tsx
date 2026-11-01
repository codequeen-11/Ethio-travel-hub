import { CheckCircle2, HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Container } from "#/components/common/Container";
import { Button } from "#/components/ui/Button";

function AboutPage() {
  return (
    <MarketingLayout>
      <main className="min-h-screen bg-slate-50 pt-20">
        {/* Hero */}
        <section className="border-b border-slate-200 bg-white">
          <Container>
            <div className="py-14 sm:py-20 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
                <Sparkles className="h-3.5 w-3.5" />
                Our Mission & Story
              </div>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Connecting the World to the Heart of Ethiopia
              </h1>

              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                EthioTravel Hub was founded to make discovering and booking authentic travel experiences across Ethiopia transparent, empowering, and unforgettable. We partner directly with local agencies, mountain guides, and community hosts across every region.
              </p>
            </div>
          </Container>
        </section>

        {/* Pillars */}
        <Container>
          <div className="py-16 sm:py-20">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                What Guides Everything We Do
              </h2>
              <p className="mt-3 text-slate-600 text-base">
                We believe that travel is most powerful when it uplifts host communities and leaves travelers with deep, authentic connections.
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <HeartHandshake className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  Direct Local Partnership
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Every tour on our platform is organized by licensed, verified local Ethiopian agencies. Your trip directly supports local scouts, community homestays, and regional economies.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <ShieldCheck className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  Transparent & Secure
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  No surprise costs or ambiguous itineraries. Each experience clearly outlines what is included, what is excluded, group sizes, and clear cancellation policies.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Users className="h-6 w-6" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  Culture & Conservation
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  From protecting the endangered Ethiopian wolf in the Bale Mountains to preserving sacred heritage in Lalibela, our itineraries respect natural ecosystems and living traditions.
                </p>
              </div>
            </div>

            {/* Impact numbers */}
            <div className="mt-16 rounded-3xl bg-slate-900 p-8 sm:p-12 text-white">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-center">
                <div>
                  <p className="text-4xl font-extrabold text-teal-400">100%</p>
                  <p className="mt-2 text-sm text-slate-300">Verified Local Partners</p>
                </div>

                <div>
                  <p className="text-4xl font-extrabold text-teal-400">12+</p>
                  <p className="mt-2 text-sm text-slate-300">Ethiopian Regions Covered</p>
                </div>

                <div>
                  <p className="text-4xl font-extrabold text-teal-400">4.9/5</p>
                  <p className="mt-2 text-sm text-slate-300">Average Traveler Satisfaction</p>
                </div>

                <div>
                  <p className="text-4xl font-extrabold text-teal-400">24/7</p>
                  <p className="mt-2 text-sm text-slate-300">Local Coordination Support</p>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-16 text-center">
              <h3 className="text-2xl font-bold text-slate-900">
                Ready to plan your Ethiopian journey?
              </h3>

              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Link to="/tours">
                  <Button size="lg">Explore Experiences</Button>
                </Link>

                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </MarketingLayout>
  );
}

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

