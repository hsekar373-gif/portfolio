import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Let's Connect</h2>
        <p className="text-gray-400 mb-8">
          I am currently open to full-time opportunities and internships in Web & Mobile Development.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-lg mb-8">
          <a href="mailto:hsekar373@gmail.com" className="hover:text-indigo-400 transition">
            📧 hsekar373@gmail.com
          </a>
          <a href="tel:+917845620150" className="hover:text-indigo-400 transition">
            📞 +91 78456 20150
          </a>
          <span className="text-gray-500">📍 Udumalpet 642154</span>
        </div>
        <p className="text-xs text-gray-600 mt-12">
          © {new Date().getFullYear()} Rajasekar R. All Rights Reserved.
        </p>
      </div>
    </section>
  );
};

export default Contact;