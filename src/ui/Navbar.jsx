import { useEffect, useState } from "react";
import { fadeIn } from "../utils/data";
import { motion } from "framer-motion";

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 200) {
        if (currentScrollY < lastScrollY) {
          // Scrolling up
          setShowNavbar(true);
        } else {
          // Scrolling down
          setShowNavbar(false);
        }
      } else {
        // If near top, always show navbar
        setShowNavbar(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <motion.nav
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      animate={showNavbar ? "show" : "hidden"}
      viewport={{ once: true }}
      className={`  fixed top-0 left-0 w-full   flex justify-center space-x-5 md:space-x-10 text-lg border-b border-gray-600 bg-linear-to-r from-gray-900 via-gray-600 to-gray-900  p-4 transition-transform duration-100 z-2 `}
    >
      <>
        {["Home", "About", "Projects", "Contact"].map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            className="text-gray-300 hover:text-white hover:bg-gray-500 hover:shadow-md shadow-gray-600  rounded-lg p-2 transition-all duration-400"
          >
            {label}
          </a>
        ))}
      </>
      {/* <div className="hidden lg:block pt-2  ">
        <a href="" className="bg-blue-400 text-white rounded-lg p-2">
          Get In Touch
        </a>
      </div> */}
    </motion.nav>
  );
};

export default Navbar;
