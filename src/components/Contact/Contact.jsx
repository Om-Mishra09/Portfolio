import React from 'react';
import { CONTACT } from '../../constants';
import { FaLinkedin, FaGithub, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-5 md:px-[10vw] relative z-10 flex flex-col items-center justify-center min-h-[80vh]">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        {/* Abstract Background Blobs within card */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-600/20 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Left Side: Info */}
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">Let's Work Together</h2>
              <p className="text-gray-400">
                Have a project in mind or just want to say hi? I'm always open to discussing new opportunities.
              </p>
            </div>

            <div className="flex flex-col space-y-4">
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition">
                  <FaLinkedin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">LinkedIn</h4>
                  <p className="text-xs text-gray-500">Connect professionally</p>
                </div>
              </a>

              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-gray-600/20 flex items-center justify-center text-gray-400 group-hover:scale-110 transition">
                  <FaGithub size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">GitHub</h4>
                  <p className="text-xs text-gray-500">View my code</p>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center space-x-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition">
                  <FaEnvelope size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Email</h4>
                  <p className="text-xs text-gray-500">{CONTACT.email}</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side: Form */}
          <form className="flex flex-col space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>

            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-[#030014] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition duration-300 text-sm"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-[#030014] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition duration-300 text-sm"
                />
              </div>
              <div>
                <textarea
                  rows="4"
                  placeholder="Your Message..."
                  className="w-full bg-[#030014] border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition duration-300 text-sm resize-none"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 py-3 rounded-lg font-bold text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] active:scale-[0.98] transition duration-300 flex items-center justify-center space-x-2"
            >
              <span>Send Message</span>
              <FaPaperPlane size={14} />
            </button>
          </form>

        </div>
      </motion.div>

    </section>
  )
}

export default Contact
