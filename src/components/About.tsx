"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiCode, FiLayout, FiServer, FiSmartphone } from "react-icons/fi";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { number: "1+", label: "Years Experience" },
    { number: "10+", label: "Projects Completed" },
    { number: "05+", label: "Happy Clients" },
    { number: "15+", label: "Technologies" },
  ];

  const services = [
    {
      icon: <FiCode className="text-3xl" />,
      title: "Frontend Development",
      description:
        "Building responsive and interactive user interfaces with React, Next.js, and modern CSS frameworks.",
    },
    {
      icon: <FiServer className="text-3xl" />,
      title: "Backend Development",
      description:
        "Creating robust APIs and server-side applications with Node.js, Express, and databases.",
    },
    {
      icon: <FiLayout className="text-3xl" />,
      title: "UI/UX Design",
      description:
        "Designing intuitive and visually appealing interfaces that provide exceptional user experiences.",
    },
    {
      icon: <FiSmartphone className="text-3xl" />,
      title: "Responsive Design",
      description:
        "Ensuring applications work seamlessly across all devices and screen sizes.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-slate-800/50" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Get to know more about my journey, skills, and what I bring to the
            table.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8">
              <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <p className="text-gray-400">
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-400">developer</span>{" "}
                  <span className="text-white">=</span> {"{"}
                </p>
                <p className="text-gray-400 pl-4">
                  name:{" "}
                  <span className="text-green-400">
                    &apos;MD. Mahbub Alam Masum&apos;
                  </span>
                  ,
                </p>
                <p className="text-gray-400 pl-4">
                  role:{" "}
                  <span className="text-green-400">
                    &apos;Full Stack Developer&apos;
                  </span>
                  ,
                </p>
                <p className="text-gray-400 pl-4">
                  passion:{" "}
                  <span className="text-green-400">
                    &apos;Building cool stuff&apos;
                  </span>
                  ,
                </p>
                <p className="text-gray-400 pl-4">
                  coffee: <span className="text-orange-400">Infinity</span>,
                </p>
                <p className="text-gray-400">{"}"};</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold mb-4">
              A passionate developer based in Dhaka, Bangladesh
            </h3>
            <p className="text-gray-400 mb-4">
              I&apos;m a Full Stack Developer with over 1 years of experience in
              building web applications. My journey started with a curiosity for
              how things work on the internet, and it has evolved into a career
              where I get to create impactful digital solutions.
            </p>
            <p className="text-gray-400 mb-6">
              I specialize in JavaScript/TypeScript ecosystem, with expertise in
              React, Next.js, and Node.js. I&apos;m passionate about writing
              clean, maintainable code and staying up-to-date with the latest
              industry trends.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 bg-slate-800 rounded-lg"
                >
                  <div className="text-2xl font-bold gradient-text">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="card hover:border hover:border-primary/50 group"
            >
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-lg font-semibold mb-2">{service.title}</h4>
              <p className="text-gray-400 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
