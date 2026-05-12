import React from "react";
import ProcessSection from "../Components/ProcessSection";
import Services from "../Components/Services";
import WhyChooseUs from "../Components/WhyChooseUs";
import PetrocoreFooter from "../Components/PetrocoreFooter";
import Navbar from "../Components/Navbar";
import Homepagehero from "../Components/Homepagehero";

const Homepage = () => {
  return (
    <div>
      <Homepagehero />
      <ProcessSection />
      <Services />
      <WhyChooseUs />
      <PetrocoreFooter />
    </div>
  );
};

export default Homepage;
