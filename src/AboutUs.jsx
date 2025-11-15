import React from "react";
import Matthew from "./assets/Matthew.jpg"; 
import Edbert from "./assets/Edbert.jpg"; 
import Manuel from "./assets/Manuel.jpg"; 

function AboutUs() {
  const team = [
    { name: "Matthew", img: Matthew },
    { name: "Edbert", img: Edbert },
    { name: "Manuel", img: Manuel },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12" id="about">
      {/* Title */}
      <h1 className="text-3xl md:text-5xl font-bold text-slate-800 text-center mb-10">
        About Us
      </h1>

      {/* Intro */}
      <p className="text-gray-600 text-lg leading-relaxed mb-10 text-center max-w-3xl mx-auto">
        Tutorin adalah platform pendidikan digital yang membantu siswa, guru,
        dan pembelajar untuk mengakses pembelajaran berkualitas dari mana saja.
      </p>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-semibold text-slate-800 mb-3">Our Mission</h2>
          <p className="text-gray-600">
            Menyediakan akses pendidikan terbaik dengan harga terjangkau.
            Menghubungkan pelajar dengan tutor berpengalaman melalui teknologi modern.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-semibold text-slate-800 mb-3">Our Vision</h2>
          <p className="text-gray-600">
            Menjadi platform pembelajaran nomor satu yang membantu jutaan pelajar
            mencapai potensi terbaik mereka.
          </p>
        </div>
      </div>

      {/* Team */}
      <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">Meet Our Team</h2>

      <div className="grid md:grid-cols-3 gap-10 text-center">
        {team.map((person, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6"
          >
            <img
              src={person.img}
              alt={person.name}
              className="w-24 h-24 mx-auto mb-4 rounded-full object-cover border"
            />
            <h3 className="text-xl font-semibold text-slate-800">{person.name}</h3>
            <p className="text-gray-500 text-sm">Founder Tutorin</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AboutUs;
