'use client';

import { useState } from 'react';

interface Technology {
  name: string;
  category: string;
  icon: string;
  color: string;
  description: string;
}

const technologies: Technology[] = [
  // Frontend
  { name: 'React', category: 'Frontend', icon: '⚛️', color: 'from-blue-400 to-blue-600', description: 'Modern UI library' },
  { name: 'Next.js', category: 'Frontend', icon: '▲', color: 'from-gray-700 to-gray-900', description: 'Full-stack React framework' },
  { name: 'React Native', category: 'Mobile', icon: '📱', color: 'from-blue-500 to-purple-500', description: 'Cross-platform mobile' },
  
  // Backend
  { name: 'Node.js', category: 'Backend', icon: '🟢', color: 'from-green-500 to-green-700', description: 'JavaScript runtime' },
  { name: 'Python', category: 'Backend', icon: '🐍', color: 'from-yellow-400 to-blue-500', description: 'Versatile programming' },
  { name: 'Java', category: 'Backend', icon: '☕', color: 'from-orange-500 to-red-600', description: 'Enterprise solutions' },
  { name: 'NestJS', category: 'Backend', icon: '🦅', color: 'from-red-500 to-pink-500', description: 'Scalable Node.js framework' },
  
  // Mobile
  { name: 'Kotlin', category: 'Mobile', icon: '🤖', color: 'from-purple-500 to-indigo-500', description: 'Android development' },
  { name: 'Swift', category: 'Mobile', icon: '🍎', color: 'from-orange-400 to-pink-500', description: 'iOS development' },
  
  // AI/ML & Data
  { name: 'TensorFlow', category: 'AI/ML', icon: '🧠', color: 'from-orange-500 to-yellow-500', description: 'Machine learning' },
  { name: 'PyTorch', category: 'AI/ML', icon: '🔥', color: 'from-red-500 to-orange-500', description: 'Deep learning' },
  { name: 'Pandas', category: 'Data', icon: '🐼', color: 'from-blue-600 to-purple-600', description: 'Data analysis' },
];

const categories = ['All', 'Frontend', 'Backend', 'Mobile', 'AI/ML', 'Data'];

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredTechnologies = activeCategory === 'All' 
    ? technologies 
    : technologies.filter(tech => tech.category === activeCategory);

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-secondary-900 via-primary-900 to-accent-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-grid opacity-10"></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-6 py-3 bg-white/10 backdrop-blur-lg rounded-full mb-6 border border-white/20">
            <span className="text-white font-semibold text-sm uppercase tracking-wider">Technology Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            <span className="block mb-2">Powered by</span>
            <span className="bg-gradient-to-r from-primary-400 via-accent-400 to-success-400 bg-clip-text text-transparent">
              Cutting-Edge Tech
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            We leverage the most advanced technologies and frameworks to build robust, 
            scalable, and future-proof solutions for your business.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                  : 'bg-white/10 backdrop-blur-lg text-white/80 hover:bg-white/20 border border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTechnologies.map((tech, index) => (
            <div
              key={tech.name}
              className="group bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${tech.color} rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300`}>
                {tech.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-300 transition-colors duration-300">
                {tech.name}
              </h3>
              <p className="text-white/70 text-sm mb-3">
                {tech.description}
              </p>
              <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-medium text-white/90">
                {tech.category}
              </span>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-block bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Build Something Amazing?
            </h3>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Let's discuss how we can leverage these technologies to bring your vision to life.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Start Your Project
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}