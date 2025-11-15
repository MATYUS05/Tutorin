import React from "react";
import { HiUserGroup, HiOutlineVideoCamera, HiOutlineBookOpen } from "react-icons/hi";

function Services() {
  const services = [
    {
      title: "Private Class",
      icon: <HiOutlineBookOpen size={40} className="text-teal-600" />,
      desc: "Belajar 1-on-1 dengan tutor berpengalaman.",
    },
    {
      title: "Group Study",
      icon: <HiUserGroup size={40} className="text-teal-600" />,
      desc: "Belajar dalam kelompok untuk diskusi interaktif.",
    },
    {
      title: "Online Mentoring",
      icon: <HiOutlineVideoCamera size={40} className="text-teal-600" />,
      desc: "Mentoring intensif melalui video call.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12" id="services">
      <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-12 text-center">
        Our Services
      </h1>

      <div className="grid md:grid-cols-3 gap-10">
        {services.map((s, i) => (
          <div
            key={i}
            className="p-10 bg-white rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition"
          >
            <div className="flex justify-center mb-4">{s.icon}</div>
            <h2 className="text-2xl font-semibold text-slate-800 mb-2">{s.title}</h2>
            <p className="text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
