import React, { useState } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ananya Sharma",
    department: "CSE, 3rd Year",
    feedback:
      "StudentVault has everything I need. The notes are super helpful and well structured.",
    rating: 5,
  },
  {
    name: "Rohit Verma",
    department: "IT, Final Year",
    feedback:
      "The placement tracker and resources helped me crack multiple interviews!",
    rating: 5,
  },
  {
    name: "Sneha Reddy",
    department: "ECE, 4th Year",
    feedback:
      "Resume builder is amazing! It helped me create a professional resume in minutes.",
    rating: 5,
  },
];

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimonials" className="bg-[#1e1b4b] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-14">
          What <span className="text-[#8B5CF6]">Students</span> Say
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {testimonials.map(({ name, department, feedback, rating }, index) => (
            <figure
              key={name}
              className="bg-[#1E1B4B] border border-white/10 rounded-2xl p-6 sm:p-7"
              onMouseEnter={() => setActiveIndex(index)}
            >
              <div
                className="flex items-center gap-1 mb-5"
                role="img"
                aria-label={`${rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < rating ? "fill-[#F59E0B] text-[#F59E0B]" : "text-white/15"
                    }`}
                  />
                ))}
              </div>

              <blockquote className="text-sm sm:text-base text-white/90 leading-relaxed mb-6">
                "{feedback}"
              </blockquote>

              <figcaption className="flex items-center gap-3">
                <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#8B5CF6]/20 text-[#c7b3f9] text-sm font-semibold">
                  {initials(name)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{name}</p>
                  <p className="text-xs text-[#94A3B8]">{department}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-10">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show testimonial from ${testimonial.name}`}
              aria-current={activeIndex === index}
              className={`h-2 rounded-full transition-all ${
                activeIndex === index ? "w-6 bg-[#8B5CF6]" : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
