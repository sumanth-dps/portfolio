import React from "react";
import { motion } from "framer-motion";
import { textPath } from "framer-motion/m";
import { fadeIn, textVariant } from "../utils/data";
const Hero = () => {
  return (
    <section id="home" className="mt-20 pb-20">
      <div className="flex flex-col md:flex-row text-center justify-between ">
        <div className="flex flex-col gap-5 justify-center">
          <motion.h1
            variants={textVariant(0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-5xl sm:text-6xl font-bold"
          >
            Hi, I'm Sumanth{" "}
            <p className="text-violet-300">MERN Stack Developer</p>
          </motion.h1>
          {/* <motion.p
            variants={textVariant(0.4)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-xl sm:text-2xl text-violet-300"
          >
            MERN Stack Developer
          </motion.p> */}
        </div>
        <motion.img
          variants={fadeIn("left", 0.6)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          src="/Hero2.png"
          alt=""
          className="w-md xl:w-lg"
        />
      </div>
    </section>
  );
};

export default Hero;
