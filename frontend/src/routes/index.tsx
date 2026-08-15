// import { createFileRoute } from '@tanstack/react-router'

// export const Route = createFileRoute('/')({ component: Home })

// function Home() {
//   return (
//     <div className="p-8">
//       <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
//       <p className="mt-4 text-lg">
//         Edit <code>src/routes/index.tsx</code> to get started.
//       </p>
//     </div>
//   )
// }

// import { MarketingLayout } from "#/layouts/MarketingLayout";
// export default function Home() {
//   return (
//     <MarketingLayout>
//       <div className="py-24 text-center">
//         <h1 className="text-5xl font-bold">
//           EthioTravel Hub
//         </h1>
//       </div>
//     </MarketingLayout>
//   );
// }

import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "#/layouts/MarketingLayout";
import { Hero } from "#/components/marketing/Hero/Hero";
import { FeaturedDestinations } from "#/components/marketing/Destinations/FeaturedDestinations";
import { PopularTours } from "#/components/marketing/Tours/PopularTours";
import { WhyEthioTravel } from "#/components/marketing/Features/WhyEthioTravel";
import { HowItWorks } from "#/components/marketing/HowItWorks/HowItWorks";
import { Testimonials } from "#/components/marketing/Testimonials/Testimonials";
import { TravelCTA } from "#/components/marketing/CTA/TravelCTA";

function HomePage() {
  return (
    <MarketingLayout>
      {/* <div className="py-24 text-center">
        <h1 className="text-5xl font-bold">
          EthioTravel Hub
        </h1>
      </div> */}
      <Hero />
      <FeaturedDestinations />
      <PopularTours />
      <WhyEthioTravel />
      <HowItWorks />
      <Testimonials />
      <TravelCTA />
    </MarketingLayout>
     
  );
}

export const Route = createFileRoute("/")({
  component: HomePage,
});