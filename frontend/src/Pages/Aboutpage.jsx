import React from "react";
import {
  Minus,
  Shield,
  Zap,
  Target,
  Award,
  Users,
  ChevronRight,
  Globe,
  Layers,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import { useNavigate } from "react-router-dom";

const AboutPage = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white min-h-screen text-[#1a1a1a] font-['Satoshi'] selection:bg-black selection:text-white">
      <Navbar />
      <header className="max-w-5xl mx-auto px-6 pt-12 pb-8 md:pt-20">
        <div className="max-w-4xl">
          <h1 className="text-3xl md:text-5xl font-black tracking-[-0.05em] text-black mb-8 leading-none">
            About Us
          </h1>
          <div className="flex items-stretch gap-6 pl-6 border-l-[1.5px] border-[#FF6B00]">
            <p className="text-base md:text-lg text-neutral-500 font-semibold leading-relaxed max-w-2xl">
              Petrocore is an integrated oil & gas service company delivering
              precision-driven solutions across the complete project lifecycle.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-24">
        <section className="py-12 border-t border-black/10 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#FF6B00]">
              Integrated Model
            </h3>
            <p className="text-xl font-bold leading-tight">
              A single-point, accountable solution for drilling and field
              development.
            </p>
            <p className="text-sm md:text-base text-neutral-500 leading-relaxed">
              We coordinate onsite supervision, cost monitoring, and risk
              management to minimize non-productive time.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#FF6B00]">
              Technical Edge
            </h3>
            <p className="text-xl font-bold leading-tight">
              Subsurface insights that strengthen drilling decisions.
            </p>
            <p className="text-sm md:text-base text-neutral-500 leading-relaxed">
              In-house G&G expertise provides technical interpretation to reduce
              geological risks during well planning.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-wider text-[#FF6B00]">
              Commitment
            </h3>
            <p className="text-xl font-bold leading-tight">
              Technically sound and commercially efficient solutions.
            </p>
            <p className="text-sm md:text-base text-neutral-500 leading-relaxed">
              We help clients achieve reliable field development outcomes
              through strict adherence to safety and quality standards.
            </p>
          </div>
        </section>

        <section className="py-12 border-t border-black/10">
          <h2 className="text-3xl font-black mb-10 opacity-60">
            The Expertise.
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
            {[
              {
                label: "Expert Workforce",
                text: "We have a team of skilled professionals with strong expertise in engineering, drilling, and oil & gas operations.",
              },
              {
                label: "Environment",
                text: "Specialized execution in high-pressure, high-temperature (HPHT) environments.",
              },
              {
                label: "Operational",
                text: "Specialists in Pad operations and directional drilling campaigns.",
              },
              {
                label: "Commercial",
                text: "Experts in cost control, performance benchmarking, and KPI tracking.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 pb-5 border-b border-black/5"
              >
                <div className="w-1.5 h-1.5 bg-[#FF6B00] mt-2 rounded-full flex-shrink-0" />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-neutral-400 block mb-2">
                    {item.label}
                  </span>
                  <p className="text-lg font-bold leading-snug">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-10 bg-black text-white px-8 rounded-sm flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-1">
            <h4 className="text-lg font-black uppercase tracking-wider ">
              The Petrocore Advantage
            </h4>
            <p className="text-neutral-400 text-sm tracking-wide">
              Flexible engagement models: Retainer, Per-Well, and Day-Rate.
            </p>
          </div>
          <div className="flex gap-8 items-center">
            <div className="text-center">
              <p className="text-xl font-black">Rapid</p>
              <p className="text-[10px] font-bold tracking-widest text-[#FF6B00] uppercase">
                Deployment
              </p>
            </div>
            <div className="w-[1px] h-10 bg-white/10" />
            <div className="text-center">
              <p className="text-xl font-black">Zero</p>
              <p className="text-[10px] font-bold tracking-widest text-[#FF6B00] uppercase">
                Compromise
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1a1a1a] text-white py-16 px-6 text-center">
        <h3 className="text-4xl md:text-5xl font-black tracking-tighter mb-8">
          READY TO <span className="text-[#FF6B00]">SCALE?</span>
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            className="bg-white text-black px-8 py-4 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg"
            onClick={() => {
              navigate("/contact");
            }}
          >
            Contact Our Team
          </button>
          <button
            className="border border-white/20 px-8 py-4 rounded-lg font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-black transition-all"
            onClick={() => {
              navigate("/services");
            }}
          >
            View Service Catalog
          </button>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
