import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT, SKILLS } from '../../constants';
import { FaReact, FaNodeJs, FaDatabase, FaPython, FaGitAlt } from 'react-icons/fa';
import { SiTypescript, SiPrisma, SiTailwindcss, SiJavascript } from 'react-icons/si';
import { TbBrandThreejs } from "react-icons/tb";

const About = () => {
  const skillIcons = [
    { Icon: FaReact, color: "#61DAFB", name: "React" },
    { Icon: FaNodeJs, color: "#339933", name: "Node.js" },
    { Icon: SiTypescript, color: "#3178C6", name: "TypeScript" },
    { Icon: SiPrisma, color: "#2D3748", name: "Prisma" },
    { Icon: FaDatabase, color: "#00758F", name: "SQL" },
    { Icon: SiTailwindcss, color: "#06B6D4", name: "Tailwind" },
    { Icon: SiJavascript, color: "#ffffff", name: "JavaScript" },
    { Icon: FaPython, color: "#3776AB", name: "Python" },
    { Icon: FaGitAlt, color: "#F05032", name: "Git" },
  ];

  return (
    <section id="about" className="py-20 px-5 md:px-20 relative z-10 w-full">
      <h2 className="text-4xl font-bold mb-10 text-center text-white">
        About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">&</span> Skills
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 max-w-7xl mx-auto h-auto md:h-[600px]">

        {/* Card 1: About Text (Large, spans 2 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="col-span-1 md:col-span-2 row-span-1 glass-card rounded-3xl p-8 flex flex-col justify-center"
        >
          <h3 className="text-4xl font-bold-italic text-white mb-4">Who I Am</h3>
          <p className="text-gray-300 text-lg leading-relaxed">
            {ABOUT.description}
          </p>
        </motion.div>

        {/* Card 2: Stats (Standard col) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="col-span-1 md:col-span-1 row-span-1 glass-card rounded-3xl p-8 flex flex-col items-center justify-center space-y-6"
        >
          <div className="text-center">
            <h4 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">2+</h4>
            <p className="text-gray-400 mt-2">Years of Experience in Coding</p>
          </div>
          <div className="w-full h-[1px] bg-white/10"></div>
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white">Rank 1</h4>
            <p className="text-gray-400 mt-2">SIH Internals</p>
          </div>
        </motion.div>

        {/* Card 3: Skills Marquee (Full width bottom on mobile, spans 2 cols on desktop) */}
        <motion.div
          id="skills"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="col-span-1 md:col-span-2 row-span-1 glass-card rounded-3xl p-0 overflow-hidden relative flex items-center"
        >
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#030014] to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#030014] to-transparent z-10"></div>

          <div className="flex animate-marquee whitespace-nowrap">
            {[...skillIcons, ...skillIcons, ...skillIcons].map((item, i) => (
              <div key={i} className="flex flex-col items-center mx-8 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-purple-500/50 transition-colors duration-300 min-w-[100px]">
                <item.Icon size={40} color={item.color} />
                <span className="text-gray-400 mt-2 text-sm">{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="col-span-1 md:col-span-1 row-span-1 glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer group hover:bg-white/10 transition duration-300"
        >
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="w-full h-full flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300 shadow-lg shadow-purple-500/30">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition">Download CV</h3>
            <p className="text-xs text-gray-500 mt-2">PDF Format</p>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
