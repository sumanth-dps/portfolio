import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/data";
const About = () => {
  return (
    <div className="grid  grid-cols-1  gap-5">
      {/* <motion.div
        variants={fadeIn("right", 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="hidden md:block p-6  overflow-hidden"
      >
        <img src="/Responsive.png" alt="" className="w-55" />
      </motion.div> */}
      <motion.div
        variants={fadeIn("left", 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="col-span-2 relative p-6 sm:p-10 shadow-md border border-gray-700 rounded-2xl overflow-hidden "
      >
        <div className="absolute inset-0 bg-[url('/bg.png')] bg-cover bg-no-repeat [background-position:0%_0%] opacity-60 pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4 ">About Me</h2>
          <p className="text-lg max-w-3xl ">
            I am a dedicated MERN Stack Developer with experience in building
            real-world applications such as eCommerce platforms and blog
            systems. I’ve successfully completed a MERN stack internship and
            possess strong skills in React, Node.js, Express, and MongoDB. With
            the ability to work across time zones and adapt to new technologies
            quickly, I focus on creating responsive, efficient, and scalable web
            applications.
          </p>
        </div>
      </motion.div>
      {/* <motion.div
        variants={fadeIn("left", 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative p-6 sm:p-10 shadow-md border border-gray-700 rounded-2xl overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/bg.png')] bg-cover bg-no-repeat [background-position:0%_0%] opacity-60 pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-4 ">About Me</h2>
          <p className="text-lg max-w-3xl ">
            I am a dedicated MERN Stack Developer with experience in building
            real-world applications such as eCommerce platforms and blog
            systems. I’ve successfully completed a MERN stack internship and
          </p>
        </div>
      </motion.div> */}
    </div>
  );
};

export default About;
