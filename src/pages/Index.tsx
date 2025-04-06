
import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AnimalsSection from "@/components/AnimalsSection";
import SupportersSection from "@/components/SupportersSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main>
        <Hero />
        <AnimalsSection />
        <SupportersSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
