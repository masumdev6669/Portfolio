"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiArrowDown,
} from "react-icons/fi";
import myPicture from "@/assets/mypicture.png";

const Hero = () => {
  const socialLinks = [
    { icon: <FiGithub />, href: "https://github.com", label: "GitHub" },
    { icon: <FiLinkedin />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <FiTwitter />, href: "https://twitter.com", label: "Twitter" },
    {
      icon: <FiMail />,
      href: "mailto:mahbubmasum2015@gmail.com",
      label: "Email",
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="container-custom section-padding relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary font-medium mb-4">Hello, I&apos;m</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              MD. Mahbub Alam Masum
              <span className="block gradient-text mt-2">
                Full Stack Developer
              </span>
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-lg">
              I build exceptional digital experiences that make a difference.
              Passionate about creating clean, user-friendly applications with
              modern technologies.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="#contact"
                className="px-6 py-3 bg-primary hover:bg-blue-600 rounded-lg font-medium transition-all hover:scale-105"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg font-medium transition-all"
              >
                View Projects
              </a>
            </div>

            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-3 bg-slate-800 hover:bg-primary rounded-full transition-all hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:flex justify-center"
          >
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-primary to-accent p-1">
                <div className="w-full h-full rounded-full bg-slate-800 overflow-hidden flex items-center justify-center">
                  <Image
                    src={myPicture}
                    alt="MD. Mahbub Alam Masum"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover object-center"
                    priority
                  />
                </div>
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-20 bg-slate-800 px-4 py-2 rounded-lg shadow-lg"
              >
                <span className="text-sm font-medium">React</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -left-4 bottom-20 bg-slate-800 px-4 py-2 rounded-lg shadow-lg"
              >
                <span className="text-sm font-medium">Node.js</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute right-10 -bottom-4 bg-slate-800 px-4 py-2 rounded-lg shadow-lg"
              >
                <span className="text-sm font-medium">Next.js</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <a href="#about" aria-label="Scroll down">
            <FiArrowDown className="text-2xl text-gray-400" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
