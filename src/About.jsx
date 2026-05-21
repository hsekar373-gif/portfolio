import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">About Me</h2>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-xl font-semibold text-indigo-600 mb-4">Profile</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            MERN Stack Developer with hands-on experience in React, Node.js, Express.js, and MongoDB, along with strong fundamentals in HTML, CSS, and JavaScript. Able to design user-friendly interfaces and develop secure backend systems. Familiar with CRUD operations, JWT authentication, and database management.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Additionally equipped with foundational experience in Python and currently building mobile applications using React Native.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-xl font-semibold text-indigo-600 mb-4">Education</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-gray-800">B.Sc. Computer Science</h4>
              <p className="text-sm text-gray-500">Sree Saraswathi Thyagaraja College | 2023 - 2026</p>
              <p className="text-sm font-semibold text-gray-700">Percentage: 67%</p>
            </div>
            <hr className="border-gray-100" />
            <div>
              <h4 className="font-bold text-gray-800">Bio-Maths (HSC)</h4>
              <p className="text-sm text-gray-500">SKP Higher Secondary School | 2021 - 2023</p>
              <p className="text-sm font-semibold text-gray-700">Percentage: 64%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;