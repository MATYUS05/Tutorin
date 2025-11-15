import React from "react";

function Courses() {
  const courses = [
    {
      title: "Matematika Dasar",
      desc: "Pelajari konsep dasar matematika dengan latihan soal lengkap.",
      level: "Beginner",
      duration: "12 Jam",
    },
    {
      title: "Bahasa Inggris",
      desc: "Kuasai grammar dan percakapan sehari-hari.",
      level: "Intermediate",
      duration: "18 Jam",
    },
    {
      title: "Fisika SMA",
      desc: "Materi lengkap dengan simulasi konsep fisika.",
      level: "Advanced",
      duration: "10 Jam",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12" id="courses">
      <h1 className="text-3xl md:text-5xl font-bold text-slate-800 mb-8 text-center">
        Our Courses
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {courses.map((c, i) => (
          <div
            key={i}
            className="p-6 bg-white shadow-lg rounded-2xl border border-gray-100"
          >
            <h2 className="text-2xl font-semibold text-slate-800 mb-2">{c.title}</h2>
            <p className="text-gray-600 mb-4">{c.desc}</p>

            <div className="flex justify-between mb-4 text-sm text-gray-500">
              <span>{c.level}</span>
              <span>{c.duration}</span>
            </div>

            <button className="w-full py-2 rounded-lg bg-teal-600 text-white font-semibold shadow-md shadow-teal-600/20 hover:bg-teal-700 transition">
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
