import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Rocket, Heart } from 'lucide-react';

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const features = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code following best practices and modern standards."
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating intuitive and beautiful user interfaces with attention to user experience and accessibility."
    },
    {
      icon: Rocket,
      title: "Performance",
      description: "Optimizing applications for speed, performance, and scalability across all devices and platforms."
    },
    {
      icon: Heart,
      title: "User-Centered",
      description: "Focusing on user needs and feedback to create meaningful and impactful digital experiences."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div variants={itemVariants}>
              <div className="relative">
                <motion.img
                  whileHover={{ scale: 1.02 }}
                  src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="About me"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-2xl"></div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white">
                Passionate Developer & Creative Problem Solver
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                With over 3 months of experience in frontend development, I specialize in creating 
                modern, responsive web applications that deliver exceptional user experiences. My 
                journey in tech started with a curiosity for how things work, which evolved into a 
                passion for building digital solutions that make a difference.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                I believe in the power of continuous learning and staying updated with the latest 
                technologies. When I'm not coding, you can find me contributing to open-source 
                projects, mentoring junior developers, or exploring new frameworks and tools.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                {['HTML', 'CSS', 'Bootstrap', 'React.js', 'javascript', 'Node.js'].map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.1 }}
                    className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-xl transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4"
                >
                  <feature.icon size={32} className="text-white" />
                </motion.div>
                <h4 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
                  {feature.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;