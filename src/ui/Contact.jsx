import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdLocalPhone } from "react-icons/md";

import { IoIosMail } from "react-icons/io";
import { Copy, Download } from "lucide-react";
import { fadeIn, textVariant } from "../utils/data";
const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("dondamurisumanth@gamil.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div>
      <section
        id="contact"
        className=" relative border border-gray-700 rounded-2xl p-6 sm:p-10 space-y-10 shadow-md overflow-hidden"
        // initial={{ opacity: 0 }}
        // whileInView={{ opacity: 1 }}
        // transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 bg-[url('/footer-grid.png')] bg-cover bg-no-repeat [background-position:0%_0%] opacity-60 pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex flex-row items-center justify-between">
            <div className="flex flex-col gap-3">
              <motion.h2
                variants={textVariant(0.3)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="text-3xl font-bold mb-4 "
              >
                Contact Me :
              </motion.h2>
              <motion.p
                variants={textVariant(0.4)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="text-lg max-w-3xl flex flex-row items-center  gap-2 "
              >
                <span className="text-3xl">
                  <IoIosMail />
                </span>
                : dondamurisumanth@gmail.com
              </motion.p>
              <motion.p
                variants={textVariant(0.5)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="text-lg max-w-3xl flex flex-row items-center  gap-2"
              >
                <span className="text-3xl">
                  <MdLocalPhone />
                </span>
                : +91 9848508925
              </motion.p>
              <div className="flex gap-6 flex-wrap">
                <motion.button
                  variants={fadeIn("right", 0.6)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  onClick={() => window.open("/sumanth_resume.pdf")}
                  className="bg-white text-[#0a192f] px-6 py-3 h-12 rounded-xl flex items-center gap-2 font-semibold shadow hover:scale-105 transition"
                >
                  <Download className="w-5 h-5" /> Download Resume
                </motion.button>

                <motion.button
                  variants={fadeIn("left", 0.6)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  onClick={handleCopy}
                  className="bg-[url(/bg.png)] bg-cover bg-no-repeat border border-gray-700 h-12 [background-position:50%_60%]  text-[#6e9de4] px-6 py-3 rounded-xl flex items-center gap-2 font-semibold shadow hover:scale-105 transition"
                >
                  <Copy className="w-5 h-5" />{" "}
                  {copied ? "Copied!" : "Copy Email"}
                </motion.button>
              </div>
              <div className="flex  gap-2 text-3xl mt-5">
                <motion.a
                  variants={fadeIn("up", 0.6)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  href="https://github.com/sumanth-dps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-200 transition"
                >
                  <FaGithub />
                </motion.a>
                <motion.a
                  variants={fadeIn("down", 0.6)}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  href="https://linkedin.com/in/sumanth-dondamuri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition"
                >
                  <FaLinkedin />
                </motion.a>
              </div>
            </div>
            <motion.img
              variants={fadeIn("right", 0.4)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              src="/Contact.png"
              alt=""
              className="hidden lg:block w-xs"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
