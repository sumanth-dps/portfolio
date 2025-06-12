import React from "react";
import { fadeIn } from "../utils/data";
import { motion } from "framer-motion";
const Education = () => {
  return (
    <>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div
          variants={fadeIn("right", 0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative p-6 sm:p-10 shadow-md border border-gray-700 rounded-2xl overflow-hidden shadow-indigo-950"
        >
          {/* Background image overlay */}
          <div className="absolute inset-0 bg-[url('/edu3.png')] bg-cover bg-no-repeat [background-position:90%_65%] opacity-35 pointer-events-none"></div>

          {/* Content */}
          <div className="relative z-10">
            <h2 className="text-2xl font-semibold mb-4">Education</h2>
            <div className="text-lg">
              <h2 className="text-xl font-semibold mb-4">
                B.Tech in Electronics and Communication Engineering
              </h2>
              <ul className="list-disc list-inside text-lg">
                <li>
                  Sasi Institute of Technology and Engineering College - 7.42
                  CGPA
                </li>
                <li>2020 - 2024</li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeIn("down", 0.4)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-rows-2 grid-cols-1 gap-5"
        >
          <div className="relative p-6 sm:p-10 shadow-md border border-gray-700 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-[url('/time.jpg')] bg-cover bg-no-repeat [background-position:90%_60%] opacity-60 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-2xl font-semibold mb-2">
                Ability to work across time zones
              </h2>
            </div>
          </div>

          <motion.div
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative p-6 sm:p-10 shadow-md border border-gray-700 rounded-2xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('/tech.jpg')] bg-cover bg-no-repeat [background-position:90%_40%] opacity-35 pointer-events-none"></div>
            <div className="relative z-10">
              <h2 className="text-2xl font-semibold mb-2">
                Adapt to new technologies quickly
              </h2>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default Education;
