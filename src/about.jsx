import React from 'react';

const About = () => {
  return (
    <div className="w-full min-h-screen bg-white font-sans">
      <div className="w-full bg-[#f1f5f8] py-16 px-8 md:px-32 mb-24">
        <h5 className="text-[#243a52] font-bold tracking-widest text-2xl">
          Home / About
        </h5>
      </div>

      <div className="max-w-5xl mx-auto px-8 pb-24 text-center">
        <div className="flex justify-center items-center gap-3 mb-10">
          <span className="text-[#ba5d2c] font-bold text-5xl md:text-6xl">/</span>
          <h3 className="text-[#102a42] font-bold text-5xl md:text-6xl tracking-wide">
            Our history
          </h3>
        </div>

        <div className="flex justify-center">
          <p className="text-[#324d67] leading-loose text-lg md:text-xl max-w-4xl text-justify [text-justify:inter-word]">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat accusantium sapiente tempora sed 
            dolore esse deserunt eaque excepturi, delectus error accusamus vel eligendi, omnis beatae. 
            Quisquam, dicta. Eos quod quisquam esse recusandae vitae neque dolore, obcaecati incidunt sesequi 
            blanditiis est exercitationem molestiae delectus saepe odio eligendi modi porro eaque in libero minus 
            unde sapiente consectetur architecto. Ullam rerum, nemo iste ex, eaque perspiciatis nisi, eum totam 
            velit saepe sed quos similique amet. Ex, voluptate accusamus nesciunt totam vitae esse iste.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;