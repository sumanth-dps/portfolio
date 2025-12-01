import React from "react";
import { motion } from "framer-motion";
import { textPath } from "framer-motion/m";
import { fadeIn, textVariant } from "../utils/data";
const Hero = () => {
  return (
    <section id="home" className="mt-20 pb-20 flex justify-center">
      <div className="w-full xl:w-3/4 grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col gap-5 justify-center">
          <motion.h1
            variants={textVariant(0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-5xl  font-bold"
          >
            Hi, I'm Sumanth{" "}
            <p className="text-violet-300">MERN Stack Developer</p>
          </motion.h1>
        </div>
        <motion.img
          variants={fadeIn("left", 0.6)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          src="/Hero2.png"
          alt=""
          className="w-full"
        />
      </div>
    </section>
  );
};

export default Hero;
