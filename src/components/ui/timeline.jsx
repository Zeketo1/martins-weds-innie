"use client";;
import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

export const Timeline = ({
  data,
  title = "Our Wedding Timeline",
  description = "Here is the schedule for our special day. We can't wait to celebrate with you!"
}) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height + 20]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full font-sans md:px-10"
      ref={containerRef}>
      <div className="max-w-7xl mx-auto py-10 px-4 md:px-8 lg:px-10 text-center flex flex-col items-center gap-4">
        <h2 className="font-primary text-5xl md:text-7xl text-primary">
          {title}
        </h2>
        <div className='w-24 h-1 bg-primary/20 rounded-full -mt-2' />
        <p
          className="font-tertiary2 text-gray-600 text-base md:text-lg max-w-2xl mt-2">
          {description}
        </p>
      </div>
      <div ref={ref} className="relative max-w-7xl mx-auto">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start pt-10 md:pt-40 md:gap-10">
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="lg:h-10 h-8 w-8 lg:w-10 absolute left-0 md:left-4 lg:left-3 rounded-full bg-[#FFF4E6] flex items-center justify-center border border-primary/20">
                <div className="h-4 w-4 rounded-full bg-primary/20 border border-primary/30 p-1 lg:p-2" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-secondary text-primary/80">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-14 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left font-secondary text-primary/80">
                {item.title}
              </h3>
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-4 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-primary/10 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]">
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-primary via-primary/50 to-transparent from-[0%] via-[10%] rounded-full" />
        </div>
      </div>
    </div>
  );
};
