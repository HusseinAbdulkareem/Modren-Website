"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const Homepage = () => {
  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="relative h-full flex lg:flex-row flex-col px-4 sm:px-8 md:px-10 lg:px-20 xl:px-48">
        {/* img */}
        <div className="relative lg:h-full lg:w-1/2 h-1/2">
          <Image className="object-contain" src="/hero.png" alt="" fill />
        </div>
        {/* text */}
        <div className="h-1/2 flex lg:h-full lg:w-1/2 flex-col gap-4 items-start justify-center">
          {/* title */}
          <h1 className="text-2xl md:text-4xl font-bold">
            Eius qui voluptatem molestiae dolores reprehen derit
          </h1>
          {/* desc */}
          <p className="md:text-xl">
            Quasi odio veritatis possimus esse neque autem error. Deleniti
            suscipit et nisi rem blanditiis sit omnis. Molestiae neque quidem
            qui
          </p>
          {/* button */}
          <div className="flex gap-4">
            <button className="p-4 rounded-lg ring-1 ring-black bg-black text-white">
              View My Work
            </button>
            <button className="p-4 rounded-lg ring-1 ring-black">
              Contact My
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Homepage;
