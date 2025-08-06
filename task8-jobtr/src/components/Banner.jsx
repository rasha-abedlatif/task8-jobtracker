import React from "react";

const Banner = () => {
  return (
 <section className="bg-gradient-to-br from-[#f5efeb] to-[#c8d9e6] py-24 px-6">
  <div className="max-w-3xl mx-auto text-center">
    <h1 className="text-5xl md:text-6xl font-extrabold text-[#2f4156] mb-4">
      Job <span className="text-[#567c8d] drop-shadow-sm">Tracker</span>
    </h1>
    <p className="text-[#2f4156] text-lg md:text-xl max-w-xl mx-auto mb-6">
      Keep track of every opportunity you apply for — stay organized, focused, and one step ahead in your job search journey!
    </p>

    <div className="flex justify-center gap-3 mt-8 text-2xl text-[#567c8d]">
      <span className="animate-bounce">📌</span>
      <span className="animate-pulse">💼</span>
      <span className="animate-spin-slow">🌟</span>
    </div>
  </div>
</section>

  );
};

export default Banner;
