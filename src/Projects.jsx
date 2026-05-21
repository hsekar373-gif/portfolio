import React from 'react';

const Projects = () => {
  const projectList = [
    {
      title: "Resume Analyzer",
      tech: "MERN Stack (React, Node, Express, MongoDB)",
      description: "Features user authentication and authorization alongside resume upload and parsing functionalities.",
    },
    {
      title: "Restaurant Order System",
      tech: "HTML, CSS, JavaScript",
      description: "A three-page order management system operating via localStorage. Features separate interactive panels where actions like marking orders complete will safely update local state dynamically.",
    },
    {
      title: "FLUTTERTOP - AI Image Generator",
      tech: "HTML, CSS (Frontend Design)",
      description: "A sleek, responsive art and image generation landing page. Utilizes customized CSS hover effects and shadow styling to dynamically feature galleries showcasing artwork cards.",
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Featured Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectList.map((project, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col justify-between p-6 hover:shadow-xl transition-shadow duration-300">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 bg-indigo-50 px-2 py-1 rounded">
                {project.tech}
              </span>
              <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{project.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.description}</p>
            </div>
            <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
              <span className="text-xs text-gray-400">Project #{index + 1}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;