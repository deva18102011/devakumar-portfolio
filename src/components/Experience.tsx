import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Rocket } from 'lucide-react';
import { experiences } from '../data/portfolio';

const Experience: React.FC = () => {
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'work':
        return Briefcase;
      case 'education':
        return GraduationCap;
      case 'project':
        return Rocket;
      default:
        return Briefcase;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'work':
        return 'bg-blue-600';
      case 'education':
        return 'bg-green-600';
      case 'project':
        return 'bg-purple-600';
      default:
        return 'bg-blue-600';
    }
  };

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
              Experience & Education
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              My professional journey, educational background, and key projects that have shaped my career.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-0.5 w-0.5 h-full bg-gradient-to-b from-blue-600 via-purple-600 to-blue-600"></div>

            <div className="space-y-12">
              {experiences.map((experience, index) => {
                const Icon = getIcon(experience.type);
                const iconColor = getIconColor(experience.type);
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={experience.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    className={`relative flex items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Timeline dot */}
                    <div className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 ${iconColor} rounded-full border-4 border-white dark:border-gray-800 z-10`}></div>

                    {/* Content card */}
                    <div className={`ml-20 md:ml-0 md:w-1/2 ${isEven ? 'md:pr-8' : 'md:pl-8'}`}>
                      <motion.div
                        whileHover={{ y: -5 }}
                        className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <div className="flex items-center mb-4">
                          <div className={`p-2 ${iconColor} rounded-lg mr-3`}>
                            <Icon size={20} className="text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                              {experience.title}
                            </h3>
                            <div className="text-sm text-gray-600 dark:text-gray-300">
                              {experience.company} • {experience.period}
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {experience.description}
                        </p>
                      </motion.div>
                    </div>

                    {/* Empty space for alternating layout on desktop */}
                    <div className="hidden md:block md:w-1/2"></div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;