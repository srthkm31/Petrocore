import React from "react";
import img1 from "../assets/Homepageservice/PMC.png";
import img2 from "../assets/Homepageservice/WellEngg.png";
import img3 from "../assets/Homepageservice/Support.png";

const Services = () => {
  return (
    <section className="py-20 md:py-32 bg-white text-[#111]">
      <div className="max-w-[1500px] mx-auto px-6 flex flex-col lg:flex-row gap-16 lg:gap-20 font-['Satoshi']">
        <div className="w-full lg:w-1/3 flex flex-col lg:sticky lg:top-24 h-fit">
          <h2 className="text-5xl lg:text-6xl font-semibold tracking-tight mb-8 leading-[4rem]">
            Core Services
          </h2>
          <p className="text-[#555] text-xl leading-relaxed mb-8 max-w-[500px]">
            From well engineering and project consultancy to operational support
            and workforce deployment, Petrocore delivers scalable,
            performance-driven solutions that help energy companies execute
            complex projects with confidence, precision, and long-term
            operational reliability.
          </p>
        </div>

        <div className="w-full lg:w-2/3 flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full md:w-1/2 rounded-[16px] overflow-hidden h-[250px] md:h-[420px] bg-[#161616]">
              <img
                src={img1}
                className="w-full h-full object-cover"
                alt="PMC"
              />
            </div>
            <div className="w-full md:w-1/2 bg-[#f4f4f4] rounded-[16px] p-8 md:p-12 flex flex-col justify-center items-center text-center">
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight uppercase">
                Project Management Consultancy
              </h3>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-4">
            <div className="w-full md:w-1/2 rounded-[16px] overflow-hidden h-[250px] md:h-[420px] bg-[#161616]">
              <img
                src={img2}
                className="w-full h-full object-cover"
                alt="Well Engineering"
              />
            </div>
            <div className="w-full md:w-1/2 bg-[#f4f4f4] rounded-[16px] p-8 md:p-12 flex flex-col justify-center items-center text-center">
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight uppercase">
                Well Engineering
              </h3>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full md:w-1/2 rounded-[16px] overflow-hidden h-[250px] md:h-[420px] bg-[#161616]">
              <img
                src={img3}
                className="w-full h-full object-cover"
                alt="Execution"
              />
            </div>
            <div className="w-full md:w-1/2 bg-[#f4f4f4] rounded-[16px] p-8 md:p-12 flex flex-col justify-center items-center text-center">
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight uppercase">
                Execution & Support
              </h3>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-4">
            <div className="w-full md:w-1/2 rounded-[16px] overflow-hidden h-[250px] md:h-[420px] bg-[#161616]">
              <img
                src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&q=80&w=800"
                className="w-full h-full object-cover"
                alt="Workforce"
              />
            </div>
            <div className="w-full md:w-1/2 bg-[#f4f4f4] rounded-[16px] p-8 md:p-12 flex flex-col justify-center items-center text-center">
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight uppercase">
                Workforce Solutions
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
