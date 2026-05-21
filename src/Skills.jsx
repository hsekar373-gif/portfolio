import React from 'react';

const Skills = () => {
  const skills = [
    { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React JS", "Figma"] },
    { category: "Backend & DB", items: ["Node JS", "Express JS", "MongoDB", "MySQL"] },
    { category: "Mobile Development", items: ["React Native"] },
    { category: "Languages & Tools", items: ["Python", "Git & GitHub", "VS Code"] }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-100 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Skills & Expertise</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skillGroup, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-bold text-lg text-indigo-600 mb-4 pb-2 border-b border-gray-100">
                {skillGroup.category}
              </h3>
              <ul className="space-y-2">
                {skillGroup.items.map((skill, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;