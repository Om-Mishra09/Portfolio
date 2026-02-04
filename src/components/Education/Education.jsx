// import React from 'react';
// import { EDUCATION } from '../../constants';

// const Education = () => {
//   return (
//     <section id="education" className="px-5 md:px-[10vw] py-20 text-white text-center relative z-10">
//       <h2 className="text-4xl font-bold mb-12">
//         Education <span className="text-[#8245ec]">.</span>
//       </h2>

//       <div className="glass-card p-8 rounded-3xl border border-white/10 hover:border-[#8245ec]/50 transition duration-300 shadow-lg inline-block w-full md:w-2/3 lg:w-1/2 mx-auto relative overflow-hidden">
//         <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl -mr-16 -mt-16"></div>

//         <h3 className="text-2xl font-bold mb-2 relative z-10">{EDUCATION.institution}</h3>
//         <p className="text-xl text-[#8245ec] font-medium mb-4 relative z-10">{EDUCATION.degree}</p>
//         <div className="flex justify-between items-center text-gray-400 mt-6 border-t border-white/10 pt-4 relative z-10">
//           <span>{EDUCATION.duration}</span>
//           <span className="bg-[#8245ec]/10 text-[#8245ec] px-3 py-1 rounded-full text-sm font-medium border border-[#8245ec]/20">
//             CGPA: {EDUCATION.grade}
//           </span>
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Education
import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaSchool, FaLaptopCode } from "react-icons/fa";

const Education = () => {
  const educationData = [
    {
      institution: "Newton School of Technology",
      degree: "B.Tech in Computer Science & AI",
      duration: "2024 - 2028",
      badge: "CGPA: 8.61/10", // Restored as requested
      badgeColor: "bg-purple-500/10 text-purple-300 border-purple-500/20",
      icon: <FaLaptopCode />,
    },
    {
      institution: "APJ College of Science",
      degree: "Intermediate (Class XII)",
      duration: "2023 - 2024",
      badge: "Grade: 72.67%",
      badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
      icon: <FaSchool />,
    },
    {
      institution: "CM International School",
      degree: "Matriculation (Class X)",
      duration: "2021 - 2022",
      badge: "Grade: 90.2%",
      badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
      icon: <FaGraduationCap />,
    },
  ];

  return (
    <section id="education" className="px-5 md:px-[10vw] py-20 text-white relative z-10">
      <h2 className="text-4xl font-bold mb-12 text-center">
        Education <span className="text-purple-500">.</span>
      </h2>

      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-8 rounded-3xl border border-white/10 hover:border-purple-500/30 transition duration-300 shadow-lg relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-purple-600/20 transition duration-500"></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl text-purple-400 border border-white/10 mt-1">
                  {edu.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{edu.institution}</h3>
                  <p className="text-lg text-gray-400 mt-1">{edu.degree}</p>
                  <p className="text-sm text-gray-500 mt-2 font-mono">{edu.duration}</p>
                </div>
              </div>
              <div className="md:self-center">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${edu.badgeColor} whitespace-nowrap`}>
                  {edu.badge}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;