"use client";

import { FaStethoscope, FaUserMd, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Awards from "@/components/Awards";
import Research from "@/components/Research";
import Initiatives from "@/components/Initiatives";
import Conferences from "@/components/Conferences";
import Volunteering from "@/components/Volunteering";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main >
      <Hero />
      <About />
      <Education />
      <Experience />
      <Awards />
      <Research />
      <Initiatives />
      <Conferences />
      <Volunteering />
      <Contact/>
    </main>
  );
}
