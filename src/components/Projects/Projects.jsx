// import React from 'react';
// import { PROJECTS } from '../../constants';
// import Tilt from 'react-parallax-tilt';
// import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
// import { motion } from 'framer-motion';

// const Projects = () => {
//     return (
//         <section id="work" className="py-24 px-5 md:px-[10vw] relative z-10 text-white">
//             <h2 className="text-4xl font-bold mb-16 text-center">
//                 My <span className="text-[#8245ec]">Projects</span>
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//                 {PROJECTS.map((project, index) => (
//                     <motion.div
//                         key={index}
//                         initial={{ opacity: 0, scale: 0.9 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.5, delay: index * 0.1 }}
//                     >
//                         <Tilt
//                             tiltMaxAngleX={10}
//                             tiltMaxAngleY={10}
//                             perspective={1000}
//                             scale={1.02}
//                             transitionSpeed={1500}
//                             className="h-full"
//                         >
//                             <div className="bg-[#121212]/40 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-[#8245ec]/50 transition duration-300 shadow-xl h-full flex flex-col justify-between group relative overflow-hidden">

//                                 {/* Background Gradient Blob */}
//                                 <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition duration-500"></div>

//                                 <div>
//                                     <div className="flex justify-between items-start mb-6 relative z-10">
//                                         <h3 className="text-2xl font-bold text-white group-hover:text-[#a855f7] transition-colors duration-300">
//                                             {project.title}
//                                         </h3>
//                                         <div className="flex space-x-3">
//                                             <a
//                                                 href={project.link}
//                                                 target="_blank"
//                                                 rel="noopener noreferrer"
//                                                 className="text-gray-400 hover:text-white bg-white/5 p-2 rounded-full hover:bg-[#8245ec] transition-all duration-300"
//                                                 title="View Code"
//                                             >
//                                                 <FaGithub size={20} />
//                                             </a>
//                                         </div>
//                                     </div>

//                                     <p className="text-gray-300 text-sm mb-6 leading-relaxed relative z-10">
//                                         {project.description}
//                                     </p>
//                                 </div>

//                                 <div className="relative z-10">
//                                     <div className="flex flex-wrap gap-2">
//                                         {project.techStack.map((tech, i) => (
//                                             <span
//                                                 key={i}
//                                                 className="text-xs font-semibold px-3 py-1 rounded-full bg-[#8245ec]/10 text-[#a855f7] border border-[#8245ec]/20"
//                                             >
//                                                 {tech}
//                                             </span>
//                                         ))}
//                                     </div>
//                                 </div>
//                             </div>
//                         </Tilt>
//                     </motion.div>
//                 ))}
//             </div>
//         </section>
//     );
// };

// export default Projects;
import React from 'react';
import { PROJECTS } from '../../constants';
import Tilt from 'react-parallax-tilt';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-5 md:px-[10vw] relative z-10 text-white">
            <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="mb-16 text-center"
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    My <span className="text-[#8245ec]">Projects</span>
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                   Innovative solutions built with modern tech stacks.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {PROJECTS.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="h-full" // Ensure height consistency
                    >
                        <Tilt
                            tiltMaxAngleX={10}
                            tiltMaxAngleY={10}
                            perspective={1000}
                            scale={1.02}
                            transitionSpeed={1500}
                            className="h-full"
                        >
                            <div className="bg-[#121212]/40 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-[#8245ec]/50 transition duration-300 shadow-xl h-full flex flex-col justify-between group relative overflow-hidden">

                                {/* Background Gradient Blob */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition duration-500"></div>
                                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition duration-500"></div>

                                <div>
                                    <div className="flex justify-between items-start mb-6 relative z-10">
                                        <h3 className="text-2xl font-bold text-white group-hover:text-[#a855f7] transition-colors duration-300">
                                            {project.title}
                                        </h3>
                                        <div className="flex space-x-3">
                                            {/* GitHub Button */}
                                            <a
                                                href={project.source_code_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-white bg-white/5 p-2.5 rounded-full hover:bg-[#8245ec] transition-all duration-300 border border-white/5"
                                                title="View Code"
                                            >
                                                <FaGithub size={20} />
                                            </a>

                                            {/* Live Demo Button (Only if link exists) */}
                                            {project.demo_link && (
                                                <a
                                                    href={project.demo_link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-gray-400 hover:text-white bg-white/5 p-2.5 rounded-full hover:bg-[#8245ec] transition-all duration-300 border border-white/5"
                                                    title="Live Demo"
                                                >
                                                    <FaExternalLinkAlt size={18} />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <p className="text-gray-300 text-sm mb-6 leading-relaxed relative z-10 line-clamp-4">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="relative z-10 pt-4 border-t border-white/5">
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#8245ec]/10 text-[#a855f7] border border-[#8245ec]/20"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Tilt>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;