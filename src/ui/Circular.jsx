import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaPython,
  FaGithub,
  FaBootstrap,
} from "react-icons/fa";
import {
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiPostman,
  SiNextdotjs,
  SiTypescript,
} from "react-icons/si";

const Circular = () => {
  const icons = [
    {
      icon: <SiTailwindcss className="text-2xl md:text-4xl" />,
      color: "#38BDF8",
      bg: "#c4e6f5",
      border: "#89c5f5",
    },
    {
      icon: <SiTypescript className="text-2xl md:text-4xl" />,
      color: "blue",
      bg: "#7cb7d1",
      border: "#6faff7",
    },
    // {
    //   icon: <SiNextdotjs className="text-2xl md:text-4xl" />,
    //   color: "black",
    //   bg: "white",
    //   border: "gray",
    // },
    {
      icon: <FaNodeJs className="text-2xl md:text-4xl" />,
      color: "#ffffff",
      bg: "#328f28",
      border: "#4ADE80",
    },
    {
      icon: <SiExpress className="text-2xl md:text-4xl" />,
      color: "#000000",
      bg: "#FFFF00",
      border: "#9CA3AF",
    },
    {
      icon: <SiMongodb className="text-2xl md:text-4xl" />,
      color: "#ffffff",
      bg: "green",
      border: "#57fa41",
    },
    {
      icon: <FaHtml5 className="text-2xl md:text-4xl" />,
      color: "orange",
      bg: "#FEF9C3",
      border: "#f0d775",
    },
    {
      icon: <FaCss3Alt className="text-2xl md:text-4xl" />,
      color: "#1572B6",
      bg: "#bad5f5",
      border: "#6faff7",
    },

    {
      icon: <FaReact className="text-2xl md:text-4xl" />,
      color: "#26C6DA",
      border: "#26C6DA",
    },
    {
      icon: <FaBootstrap className="text-2xl md:text-4xl" />,
      color: "#7952b3",
      bg: "#d5b0f5",
      border: "#b775f0",
    },

    {
      icon: <SiPostman className="text-2xl md:text-4xl" />,
      color: "#FFEDD5",
      bg: "#ff3503",
      border: "#FFEDD5",
    },
    {
      icon: <FaPython className="text-2xl md:text-4xl" />,
      color: "#3776AB",
      bg: "#f0db75",
      border: "#75bff0",
    },
    {
      icon: <FaGithub className="text-2xl md:text-4xl" />,
      color: "#181717",
      bg: "white",
      border: "gray",
    },
  ];

  return (
    <div className="h-auto  flex items-center justify-center p-4">
      <div className="relative w-full max-w-md aspect-square">
        {/* Background circles */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute w-full h-full rounded-full border-2 border-purple-500 opacity-20"></div>
          <div className="absolute w-[90%] h-[90%] rounded-full border-2 border-blue-400 opacity-20"></div>
          <div className="absolute w-[80%] h-[80%] rounded-full border-2 border-cyan-300 opacity-20"></div>
        </div>

        {/* Center React icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-18 h-18 md:w-24 md:h-24  rounded-full flex items-center justify-center border-4 bg-[#f4f5e0] border-[#FEF08A] shadow-lg shadow-[#FEF08A]/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            <SiJavascript className="text-4xl md:text-6xl text-[#F7DF1E] p-1 " />
          </motion.div>
        </div>

        {/* Orbiting icons */}
        {icons.map((item, index) => {
          const angle = (index / icons.length) * 2 * Math.PI;
          const radius = 45; // Percentage of container
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <motion.div
              key={index}
              className="absolute rounded-full flex items-center justify-center bg-gray-800 p-3 border-2 border-white/10 shadow-lg"
              style={{
                left: `calc(50% + ${x}%)`,
                top: `calc(50% + ${y}%)`,
                transform: "translate(-50%, -50%)",
                color: item.color,
                backgroundColor: item.bg,
                borderWidth: "4px",
                borderColor: item.border,
              }}
              initial={{ opacity: 0, scale: 0, x: "-50%", y: "-50%" }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: index * 0.1,
              }}
              whileHover={{
                scale: 1.2,
                boxShadow: `0 0 15px ${item.color}`,
              }}
            >
              {item.icon}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Circular;

