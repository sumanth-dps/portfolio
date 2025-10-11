// import { motion } from "framer-motion";
// import { FaReact, FaNodeJs } from "react-icons/fa";
// import { LiaLocationArrowSolid } from "react-icons/lia";
// import { SiMongodb, SiExpress, SiTailwindcss } from "react-icons/si";

// const projects = [
//   {
//     title: "E-Commerce Web Application",
//     image: "/bg_img1.png",
//     description:
//       "E-commerce website with JWTuser authentication, cart, payment integration and admin dashboard.",
//     tools: [
//       <FaReact style={{ color: "#61DBFB" }} />,
//       <FaNodeJs style={{ color: "#68A063" }} />,
//       <SiMongodb style={{ color: "#4DB33D" }} />,
//       <SiTailwindcss style={{ color: "#38BDF8" }} />,
//       <SiExpress style={{ color: "#F7DF1E" }} />,
//     ],
//     link: "https://forever-frontend-two-mu.vercel.app/",
//   },
//   {
//     title: "Blog Web Application",
//     image: "/bg_img2.png",
//     description:
//       "A personal blog platform with rich text editor, likes, comments and category filters and JWT and Google authentication.",
//     tools: [
//       <FaReact style={{ color: "#61DBFB" }} />,
//       <FaNodeJs style={{ color: "#68A063" }} />,
//       <SiExpress style={{ color: "#F7DF1E" }} />,
//       <SiMongodb style={{ color: "#4DB33D" }} />,
//       <SiTailwindcss style={{ color: "#38BDF8" }} />,
//     ],
//     link: "https://blog-mern-stack-qrep.vercel.app",
//   },
//   {
//     title: "Authentication App",
//     image: "/bg_img3.png",
//     description:
//       "Authentication system that includes Email Verification and Password Reset Feature using a secure  OTP sent to user's email address.",
//     tools: [
//       <FaReact style={{ color: "#61DBFB" }} />,
//       <FaNodeJs style={{ color: "#68A063" }} />,
//       <SiExpress style={{ color: "#F7DF1E" }} />,
//       <SiMongodb style={{ color: "#4DB33D" }} />,
//       <SiTailwindcss style={{ color: "#38BDF8" }} />,
//     ],
//     link: "https://authentication-otpp.netlify.app",
//   },
//   {
//     title: "Weather Now",
//     image: "/bg_img3.png",
//     description:
//       "Real-time weather app that displays live temperature, humidity, and wind data for any city using the OpenWeather API.",
//     tools: [
//       <FaReact style={{ color: "#61DBFB" }} />,
//       <SiTailwindcss style={{ color: "#38BDF8" }} />,
//     ],
//     link: "https://weather-now-alpha-six.vercel.app/",
//   },
// ];
// const Projects = () => {
//   return (
//     <div>
//       <section
//         id="projects"
//         className="border border-gray-700 rounded-2xl p-6 sm:p-10 space-y-12 shadow-md"
//       >
//         <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-6 ">
//           {projects.map((project, index) => (
//             <div
//               key={index}
//               className="relative flex flex-col  gap-8 items-center border border-gray-600 rounded-xl p-6 py-12  overflow-hidden"
//             >
//               <div className="absolute inset-0 bg-[url('/bg.png')] bg-cover bg-no-repeat [background-position:0%_0%] opacity-60 pointer-events-none"></div>
//               <div className="relative z-10">
//                 <img
//                   src={project.image}
//                   alt={project.title}
//                   className="w-full  rounded-xl shadow-md"
//                 />
//                 <div className="flex-1 space-y-4">
//                   <h3 className="text-2xl font-semibold">{project.title}</h3>
//                   <p className="text-lg text-gray-300">{project.description}</p>
//                   <div className="flex flex-row  ">
//                     <div className="relative">
//                       <div className="relative  text-2xl">
//                         <div className="absolute   bg-black rounded-full p-2 border-1 border-emerald-50 ">
//                           <FaReact style={{ color: "#61DBFB" }} />
//                         </div>
//                         <div className="absolute left-8 bg-black rounded-full p-2 border-1 border-emerald-50 ">
//                           <FaNodeJs style={{ color: "#68A063" }} />
//                         </div>
//                         <div className="absolute left-16 bg-black rounded-full p-2 border-1 border-emerald-50 ">
//                           <SiExpress style={{ color: "#F7DF1E" }} />
//                         </div>
//                         <div className="absolute left-24 bg-black rounded-full p-2 border-1 border-emerald-50 ">
//                           <SiMongodb style={{ color: "#4DB33D" }} />
//                         </div>
//                         <div className="absolute left-32 bg-black rounded-full p-2 border-1 border-emerald-50 ">
//                           <SiTailwindcss style={{ color: "#38BDF8" }} />
//                         </div>
//                       </div>
//                     </div>

//                     <div className=" text-md gap-1 pl-2 pt-13 xl:pt-2 xl:pl-50 text-indigo-400 flex flex-row">
//                       <a href={project.link} className="">
//                         Check Live Server
//                       </a>
//                       <LiaLocationArrowSolid className="transform rotate-90 translate-y-1.5" />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Projects;
// import { motion } from "framer-motion";
// import { FaReact, FaNodeJs } from "react-icons/fa";
// import { LiaLocationArrowSolid } from "react-icons/lia";
// import { SiMongodb, SiExpress, SiTailwindcss } from "react-icons/si";

// const projects = [
//   {
//     title: "E-Commerce Web Application",
//     image: "/bg_img1.png",
//     description:
//       "E-commerce website with JWT user authentication, cart, payment integration and admin dashboard.",
//     tools: [
//       <FaReact style={{ color: "#61DBFB" }} />,
//       <FaNodeJs style={{ color: "#68A063" }} />,
//       <SiMongodb style={{ color: "#4DB33D" }} />,
//       <SiTailwindcss style={{ color: "#38BDF8" }} />,
//       <SiExpress style={{ color: "#F7DF1E" }} />,
//     ],
//     link: "https://forever-frontend-two-mu.vercel.app/",
//   },
//   {
//     title: "Blog Web Application",
//     image: "/bg_img2.png",
//     description:
//       "A personal blog platform with rich text editor, likes, comments, category filters and JWT and Google authentication.",
//     tools: [
//       <FaReact style={{ color: "#61DBFB" }} />,
//       <FaNodeJs style={{ color: "#68A063" }} />,
//       <SiExpress style={{ color: "#F7DF1E" }} />,
//       <SiMongodb style={{ color: "#4DB33D" }} />,
//       <SiTailwindcss style={{ color: "#38BDF8" }} />,
//     ],
//     link: "https://blog-mern-stack-qrep.vercel.app",
//   },
//   {
//     title: "Authentication App",
//     image: "/bg_img3.png",
//     description:
//       "Authentication system that includes Email Verification and Password Reset Feature using a secure OTP sent to user's email address.",
//     tools: [
//       <FaReact style={{ color: "#61DBFB" }} />,
//       <FaNodeJs style={{ color: "#68A063" }} />,
//       <SiExpress style={{ color: "#F7DF1E" }} />,
//       <SiMongodb style={{ color: "#4DB33D" }} />,
//       <SiTailwindcss style={{ color: "#38BDF8" }} />,
//     ],
//     link: "https://authentication-otpp.netlify.app",
//   },
//   {
//     title: "Weather Now",
//     image: "/bg_img3.png",
//     description:
//       "Real-time weather application that fetches live temperature, humidity, and wind details from an API and dynamically updates the interface based on current conditions.",
//     tools: [
//       <FaReact style={{ color: "#61DBFB" }} />,
//       <SiTailwindcss style={{ color: "#38BDF8" }} />,
//     ],
//     link: "https://weather-now-alpha-six.vercel.app/",
//   },
// ];

// const Projects = () => {
//   return (
//     <section
//       id="projects"
//       className="border border-gray-700 rounded-2xl p-6 sm:p-10 space-y-12 shadow-md"
//     >
//       <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {projects.map((project, index) => (
//           <div
//             key={index}
//             className="relative flex flex-col gap-8 items-center border border-gray-600 rounded-xl p-6 py-12 overflow-hidden"
//           >
//             {/* Background */}
//             <div className="absolute inset-0 bg-[url('/bg.png')] bg-cover bg-no-repeat opacity-60 pointer-events-none"></div>

//             {/* Project Content */}
//             <div className="relative z-10 space-y-4">
//               <img
//                 src={project.image}
//                 alt={project.title}
//                 className="w-full rounded-xl shadow-md"
//               />

//               <h3 className="text-2xl font-semibold">{project.title}</h3>
//               <p className="text-lg text-gray-300">{project.description}</p>

//               {/* Dynamic Tools */}
//               <div className="flex flex-wrap gap-3 text-2xl">
//                 {project.tools.map((icon, i) => (
//                   <div
//                     key={i}
//                     className="bg-black rounded-full p-2 border border-gray-500"
//                   >
//                     {icon}
//                   </div>
//                 ))}
//               </div>

//               {/* Live Link */}
//               <div className="flex flex-row text-indigo-400 pt-4">
//                 <a
//                   href={project.link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="hover:underline"
//                 >
//                   Check Live Server
//                 </a>
//                 <LiaLocationArrowSolid className="transform rotate-90 translate-y-1.5 ml-1" />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;

import { motion } from "framer-motion";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { LiaLocationArrowSolid } from "react-icons/lia";
import { SiMongodb, SiExpress, SiTailwindcss } from "react-icons/si";

const projects = [
  {
    title: "E-Commerce Web Application",
    image: "/bg_img1.png",
    description:
      "E-commerce website with JWT user authentication, cart, payment integration and admin dashboard.",
    tools: [
      <FaReact style={{ color: "#61DBFB" }} />,
      <FaNodeJs style={{ color: "#68A063" }} />,
      <SiMongodb style={{ color: "#4DB33D" }} />,
      <SiTailwindcss style={{ color: "#38BDF8" }} />,
      <SiExpress style={{ color: "#F7DF1E" }} />,
    ],
    link: "https://forever-frontend-two-mu.vercel.app/",
  },
  {
    title: "Blog Web Application",
    image: "/bg_img2.png",
    description:
      "A personal blog platform with rich text editor, likes, comments, category filters and JWT and Google authentication.",
    tools: [
      <FaReact style={{ color: "#61DBFB" }} />,
      <FaNodeJs style={{ color: "#68A063" }} />,
      <SiExpress style={{ color: "#F7DF1E" }} />,
      <SiMongodb style={{ color: "#4DB33D" }} />,
      <SiTailwindcss style={{ color: "#38BDF8" }} />,
    ],
    link: "https://blog-mern-stack-qrep.vercel.app",
  },
  {
    title: "AI Image Generator",
    image: "/bg_img5.png",
    description:
      "An AI-powered image regenerator built with the MERN stack, integrating ClipDrop API for image enhancement and Razorpay for secure credit-based payments.",
    tools: [
      <FaReact style={{ color: "#61DBFB" }} />,
      <FaNodeJs style={{ color: "#68A063" }} />,
      <SiExpress style={{ color: "#F7DF1E" }} />,
      <SiMongodb style={{ color: "#4DB33D" }} />,
      <SiTailwindcss style={{ color: "#38BDF8" }} />,
    ],
    link: "https://ai-image-generation-frontend-eta.vercel.app",
  },
  
  {
    title: "Weather Now",
    image: "/bg_img4.png",
    description:
      "Real-time weather application that fetches live temperature, humidity, and wind details from an API and dynamically updates the interface based on current conditions.",
    tools: [
      <FaReact style={{ color: "#61DBFB" }} />,
      <SiTailwindcss style={{ color: "#38BDF8" }} />,
    ],
    link: "https://weather-now-alpha-six.vercel.app/",
  },
  {
    title: "Authentication App",
    image: "/bg_img3.png",
    description:
      "Authentication system that includes Email Verification and Password Reset Feature using a secure OTP sent to user's email address.",
    tools: [
      <FaReact style={{ color: "#61DBFB" }} />,
      <FaNodeJs style={{ color: "#68A063" }} />,
      <SiExpress style={{ color: "#F7DF1E" }} />,
      <SiMongodb style={{ color: "#4DB33D" }} />,
      <SiTailwindcss style={{ color: "#38BDF8" }} />,
    ],
    link: "https://authentication-otpp.netlify.app",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="border border-gray-700 rounded-2xl p-6 sm:p-10 space-y-12 shadow-md"
    >
      <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="relative flex flex-col gap-8 items-center border border-gray-600 rounded-xl p-6 py-12 overflow-hidden"
          >
            {/* Background */}
            <div className="absolute inset-0 bg-[url('/bg.png')] bg-cover bg-no-repeat opacity-60 pointer-events-none"></div>

            {/* Project Content */}
            <div className="relative z-10 space-y-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full rounded-xl shadow-md"
              />

              <h3 className="text-2xl font-semibold">{project.title}</h3>
              <p className="text-lg text-gray-300">{project.description}</p>

              {/* Overlapping Tools Section */}
              <div className="relative h-1 mt-4">
                <div className="flex items-center text-2xl pt-4">
                  {project.tools.map((icon, i) => (
                    <div
                      key={i}
                      className="absolute bg-black rounded-full p-2 border border-gray-500"
                      style={{
                        left: `${i * 28}px`, // spacing between overlaps
                        zIndex: project.tools.length - i,
                      }}
                    >
                      {icon}
                    </div>
                  ))}
                </div>
                
              </div>

              {/* Live Link */}
              <div className="flex flex-row text-indigo-400 pt-8">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Check Live Server
                </a>
                <LiaLocationArrowSolid className="transform rotate-90 translate-y-1.5 ml-1" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
