import React from "react";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Homepage from "./Pages/Homepage";
import Servicepage from "./Pages/Servicepage";
// import CaseStudyPage from "./Pages/CaseStudyPage";
import Aboutpage from "./Pages/Aboutpage";
import Contactpage from "./Pages/ContactPage";
import Careerpage from "./Pages/Careerpage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/services" element={<Servicepage />} />
        {/* <Route path="/case-studies" element={<CaseStudyPage />} /> */}
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/contact" element={<Contactpage />} />
        <Route path="/career" element={<Careerpage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
