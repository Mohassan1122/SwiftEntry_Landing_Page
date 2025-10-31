import React from "react";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import WhatIsSwiftEntry from "./components/WhatIsSwiftEntry";
import WhyChooseSwiftEntry from "./components/WhyChooseSwiftEntry";
import ClientsSay from "./components/ClientsSay";
import PowerfulFeatures from "./components/PowerfulFeatures";
import FAQs from "./components/FAQs";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <HeroSection />
      <HowItWorks />
      <WhatIsSwiftEntry />
      <WhyChooseSwiftEntry />
      <ClientsSay />
      <PowerfulFeatures />
      <FAQs />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;
