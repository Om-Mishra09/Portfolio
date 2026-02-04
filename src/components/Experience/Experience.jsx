import React from 'react';
import { EXPERIENCES } from '../../constants';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';

const Experience = () => {
    return (
        <section id="experience" className="py-20 px-5 md:px-[10vw] relative z-10 text-white">
            <h2 className="text-4xl font-bold mb-16 text-center">
                Experience <span className="text-[#8245ec]">.</span>
            </h2>

            <div className="relative max-w-4xl mx-auto">
                {/* Vertical Line */}
                <div className="absolute left-[20px] md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#8245ec] via-purple-500 to-transparent opacity-30"></div>

                <div className="flex flex-col space-y-12">
                    {EXPERIENCES.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                } flex-row`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[12px] md:left-1/2 transform md:-translate-x-1/2 w-5 h-5 bg-[#050414] border-4 border-[#8245ec] rounded-full z-20 shadow-[0_0_15px_rgba(130,69,236,0.6)]"></div>

                            {/* Content Card */}
                            <div className={`ml-12 md:ml-0 w-full md:w-[45%] ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                                <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-[#8245ec]/30 transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/10 relative overflow-hidden">
                                    {/* Hover Glow */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

                                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-[#8245ec] transition duration-300">{exp.role}</h3>
                                    <h4 className="text-lg text-gray-300 font-medium">{exp.company}</h4>

                                    <div className={`flex items-center text-gray-400 text-sm mt-2 mb-4 space-x-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                                        <FaCalendarAlt className="text-[#8245ec]" />
                                        <span>{exp.duration}</span>
                                    </div>

                                    <ul className={`list-disc list-inside space-y-2 text-gray-400 text-sm leading-relaxed ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} marker:text-[#8245ec]`}>
                                        {exp.description.map((desc, i) => (
                                            <li key={i}>{desc}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Empty Space for the other side on desktop */}
                            <div className="hidden md:block md:w-[45%]"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
