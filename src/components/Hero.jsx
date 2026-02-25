import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-center w-full min-h-screen px-4 md:px-[10vw] bg-[#030014] overflow-hidden">
      
      {/* Background Gradients (Subtle) */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vh] bg-purple-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vh] bg-cyan-600/20 rounded-full blur-[100px]" />

      {/* LEFT SIDE: Text & CTA */}
      <div className="w-full md:w-1/2 z-10 flex flex-col items-start justify-center text-left pt-20 md:pt-0">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="py-2 px-4 rounded-full border border-purple-500/30 bg-purple-500/10 inline-block mb-6 backdrop-blur-md">
            <span className="text-purple-300 text-sm font-medium tracking-wide">
              🚀 Available for Hire
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6 tracking-tight">
            Engineering High-Performance <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              Full Stack Applications
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
            I am <span className="text-white font-semibold">Om Dhiraj Mishra</span>. 
            Speed matters. I specialize in optimizing the entire stack—from <span className="text-purple-400">Node.js APIs</span> and <span className="text-cyan-400">SQL Queries</span> deep in the server to smooth, responsive <span className="text-purple-400">React Interfaces</span>.
          </p>

          <div className="flex items-center space-x-6">
            <a
              href="#work"
              className="px-8 py-3 bg-white text-black rounded-lg font-bold text-lg hover:bg-gray-200 transition duration-300"
            >
              View Work
            </a>
            <div className="flex space-x-4">
              {/* Remember to add your real links here */}
              <a href="https://github.com/Om-Mishra09" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                <FaGithub size={28} />
              </a>
              <a href="https://www.linkedin.com/in/om-mishra-115529317/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                <FaLinkedin size={28} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE: The "Code Window" (Professional Visual) */}
      <div className="w-full md:w-1/2 h-full flex items-center justify-center mt-12 md:mt-0 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 10, rotateY: -10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full max-w-md bg-[#0d1117] border border-gray-700/50 rounded-xl shadow-2xl shadow-purple-500/20 overflow-hidden font-mono text-sm"
        >
          {/* Window Header */}
          <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-gray-700/50">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="ml-4 text-xs text-gray-400">om_portfolio.js</div>
          </div>

          {/* Code Content */}
          <div className="p-6 text-gray-300 leading-relaxed">
            <div>
              <span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> <span className="text-white">=</span> <span className="text-yellow-400">{`{`}</span>
            </div>
            <div className="pl-4">
              <span className="text-white">name:</span> <span className="text-green-400">'Om Dhiraj Mishra'</span>,
            </div>
            <div className="pl-4">
              <span className="text-white">role:</span> <span className="text-green-400">'Full Stack Engineer'</span>,
            </div>
            <div className="pl-4">
              <span className="text-white">skills:</span> <span className="text-yellow-400">[</span>
            </div>
            <div className="pl-8">
              <span className="text-green-400">'Node.js'</span>, <span className="text-green-400">'React'</span>, <span className="text-green-400">'SQL'</span>,
            </div>
            <div className="pl-8">
              <span className="text-green-400">'Prisma'</span>, <span className="text-green-400">'Express.js'</span>
            </div>
            <div className="pl-4">
              <span className="text-yellow-400">]</span>,
            </div>
            <div className="pl-4">
              <span className="text-white">hardWorker:</span> <span className="text-cyan-400">true</span>,
            </div>
            <div className="pl-4">
              <span className="text-white">quickLearner:</span> <span className="text-cyan-400">true</span>,
            </div>
            <div className="pl-4">
               <span className="text-gray-500">// Ready for new challenges</span>
            </div>
            <div>
              <span className="text-yellow-400">{`}`}</span>;
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;