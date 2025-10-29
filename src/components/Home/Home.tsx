"use client";
import React from "react";
import { HeroSection } from "./HeroSection";
import StatusSection from "./StatusSection";
import { FeaturesSection } from "./FeaturesSection";
import { MemoriesSection } from "./MemoriesSection";
import { CTASection } from "./CTAsection";

function Home() {
  return (
    <div className="">
      {/* Hero Section */}
      <HeroSection />
      <StatusSection />
      <FeaturesSection />
      <MemoriesSection />
      <CTASection/>
    </div>
  );
}

export default Home;
