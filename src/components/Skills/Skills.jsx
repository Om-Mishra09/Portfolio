import React from 'react';
import { SKILLS } from '../../constants';

const Skills = () => {
  return (
    <div id="skills" className="px-[7vw] md:px-[7vw] lg:px-[20vw] py-16 text-white min-h-[50vh] flex flex-col justify-center">
      <h2 className="text-4xl font-bold mb-16 text-center">
        Skills <span className="text-[#8245ec]">.</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(SKILLS).map(([category, skills], index) => (
          <div key={index} className="bg-[#121212] bg-opacity-60 backdrop-blur-md p-6 rounded-xl border border-white/10 hover:border-[#8245ec]/50 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-center border-b border-[#8245ec]/30 pb-2">{category}</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((skill, i) => (
                <div key={i} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#8245ec] to-[#a855f7] rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                  <div className="relative bg-[#050414] border border-white/10 px-4 py-2 rounded-lg text-sm font-medium tracking-wide hover:text-[#8245ec] transition duration-300 cursor-default">
                    {skill}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills
