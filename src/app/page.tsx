import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/landing/Hero";
import { StatStrip } from "@/components/landing/StatStrip";
import { RouterExplainer } from "@/components/landing/RouterExplainer";
import { OutcomeContracts } from "@/components/landing/OutcomeContracts";
import { CostSuccess } from "@/components/landing/CostSuccess";
import { Surfaces } from "@/components/landing/Surfaces";
import { Capabilities } from "@/components/landing/Capabilities";
import { ChannelBudgets } from "@/components/landing/ChannelBudgets";
import { Providers } from "@/components/landing/Providers";
import { InstallSteps } from "@/components/landing/InstallSteps";
import { Team } from "@/components/landing/Team";
import { Lifecycle } from "@/components/landing/Lifecycle";
import { FinalCTA } from "@/components/landing/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StatStrip />
        <RouterExplainer />
        <OutcomeContracts />
        <CostSuccess />
        <Surfaces />
        <Capabilities />
        <Lifecycle />
        <ChannelBudgets />
        <Providers />
        <InstallSteps />
        <Team />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
