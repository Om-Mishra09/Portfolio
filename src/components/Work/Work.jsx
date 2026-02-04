import React from 'react';
import { EXPERIENCES, PROJECTS } from '../../constants';
import { Tilt } from 'react-tilt';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { FaReact, FaServer } from 'react-icons/fa'; // Icons for timeline

const Work = () => {
  const defaultOptions = {
    reverse: false,  // reverse the tilt direction
    max: 35,     // max tilt rotation (degrees)
    perspective: 1000,   // Transform perspective, the lower the more extreme the tilt gets.
    scale: 1.05,   // 2 = 200%, 1.5 = 150%, etc..
    speed: 1000,   // Speed of the enter/exit transition
    transition: true,   // Set a transition on enter/exit.
    axis: null,   // What axis should be disabled. Can be X or Y.
    reset: true,   // If the tilt effect has to be reset on exit.
    easing: "cubic-bezier(.03,.98,.52,.99)",    // Easing on enter/exit.
  }

  return (
    <div id="work" className="px-5 md:px-[10vw] py-20 text-white relative z-10">

      {/* Experience Section */}
      <h2 className="text-4xl font-bold mb-16 text-center text-white">
        Experience <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">&</span> History
      </h2>

      <div className="flex flex-col">
        <VerticalTimeline lineColor="#2b2d42">
          {EXPERIENCES.map((exp, index) => (
            <VerticalTimelineElement
              key={index}
              className="vertical-timeline-element--work"
              contentStyle={{ background: 'rgba(255, 255, 255, 0.05)', color: '#fff', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: 'none' }}
              contentArrowStyle={{ borderRight: '7px solid  rgba(255, 255, 255, 0.05)' }}
              date={exp.duration}
              iconStyle={{ background: '#050414', color: '#8245ec', border: '2px solid #8245ec' }}
              icon={<FaServer />}
            >
              <h3 className="vertical-timeline-element-title text-xl font-bold">{exp.role}</h3>
              <h4 className="vertical-timeline-element-subtitle text-gray-400 mt-1">{exp.company}</h4>
              <ul className="list-disc list-inside space-y-2 text-gray-300 mt-4 text-sm leading-relaxed">
                {exp.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>

      {/* Projects Section */}
      <h2 className="text-4xl font-bold mt-32 mb-16 text-center text-white">
        My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Projects</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PROJECTS.map((project, index) => (
          <Tilt key={index} options={defaultOptions} className="h-full">
            <div className="bg-[#121212] bg-opacity-30 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:border-[#8245ec]/50 transition duration-300 shadow-xl h-full flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-500 to-cyan-500 transition-all duration-300">
                    {project.title}
                  </h3>
                  <div className="flex space-x-3">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#8245ec] transition transform hover:scale-110">
                      <FaGithub size={24} />
                    </a>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r from-purple-900/40 to-cyan-900/40 text-gray-200 border border-white/10 shadow-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Tilt>
        ))}
      </div>

    </div>
  )
}

export default Work
