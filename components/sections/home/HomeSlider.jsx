"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const slides = [
  {
    id: 1,
    image: "/images/slider/picture1.jpg",
  },
  {
    id: 2,
    image: "/images/slider/picture2.jpg",
  },
  {
    id: 3,
    image: "/images/slider/picture3.jpg",
  },
  {
    id: 4,
    image: "/images/slider/picture4.jpg",
  },
  {
    id: 5,
    image: "/images/slider/picture5.jpg",
  },
  {
    id: 6,
    image: "/images/slider/picture6.jpg",
  },
];

const HomeSlider = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[activeSlide];

  return (
    <section className="w-full mb-10" dir="rtl">
      <div className="relative w-full h-75 sm:h-85 lg:h-115 overflow-hidden rounded-2xl">
        {/* Background Image */}
        <Image
          key={currentSlide.id}
          src={currentSlide.image}
          alt={currentSlide.title}
          fill
          priority={activeSlide === 0}
          sizes="100vw"
          className="object-cover"
        />

        {/* Content */}
        <div className="relative z-10 flex items-center h-full px-6 sm:px-12 lg:px-16">
          <div
            key={currentSlide.id}
            className="max-w-xl text-white animate-fade-in"
          >
            {/* <span className="text-[#ebd5ab] text-sm sm:text-base font-medium">
              {currentSlide.subtitle}
            </span> */}

            {/* <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold leading-relaxed mt-5 mb-5">
              {currentSlide.title}
            </h1> */}

            {/* <p className="text-gray-200 text-sm sm:text-base leading-8 max-w-xl mb-8">
              {currentSlide.description}
            </p>   */}

            <Link
              href="/header/courses"
              className="inline-flex items-center gap-3 bg-[#ebd5ab] text-[#222831] px-6 py-3  lg:mt-90 md:mt-80 mt-65 rounded-lg font-bold hover:bg-white transition"
            >
              مشاهده دوره‌ها
              <FiArrowLeft size={18} />
            </Link>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute z-20 bottom-5 left-5 sm:left-10 flex items-center gap-3">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="اسلاید قبلی"
            className="w-10 h-10 rounded-full border-2 border-black/80 text-black flex items-center justify-center hover:bg-[#ebd5ab] hover:text-[#222831] transition"
          >
            <FiArrowRight />
          </button>

          <div className="flex items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`اسلاید ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === index ? "w-8 bg-[#646464]" : "w-2 bg-black/60"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="اسلاید بعدی"
            className="w-10 h-10 rounded-full border-2 border-black/80 text-black flex items-center justify-center hover:bg-[#ebd5ab] hover:text-[#222831] transition"
          >
            <FiArrowLeft />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomeSlider;
