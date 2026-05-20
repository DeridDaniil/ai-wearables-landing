import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { Intro } from '../components/sections/Intro';
import { DeviceEcosystem } from '../components/sections/DeviceEcosystem';
import { HowItWorks } from '../components/sections/HowItWorks';
import { PersonalIntelligenceLayer } from '../components/sections/PersonalIntelligenceLayer';
import { EverydayScenarios } from '../components/sections/EverydayScenarios';
import { Benefits } from '../components/sections/Benefits';
import { RisksEthics } from '../components/sections/RisksEthics';
import { FutureInterface } from '../components/sections/FutureInterface';
import { usePageTitle } from '../hooks/usePageTitle';

export function LandingPage() {
  usePageTitle('AI Wearables — Intelligence You Can Wear');

  return (
    <div className="relative min-h-screen bg-ink-900 text-white">
      <Header />
      <main>
        <Hero />
        <Intro />
        <DeviceEcosystem />
        <HowItWorks />
        <PersonalIntelligenceLayer />
        <EverydayScenarios />
        <Benefits />
        <RisksEthics />
        <FutureInterface />
      </main>
      <Footer />
    </div>
  );
}
