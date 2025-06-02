"use client";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const About = () => {
  const skillsRef = useRef();
  const isSkillsRefInView = useInView(skillsRef, {
    margin: "10000px",
  });

  const experienceRef = useRef();
  const isEexperienceInView = useInView(experienceRef);

  return (
    <motion.div
      className="h-full w-full overflow-y-scroll overflow-x-hidden"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      <div className="container w-full h-full lg:flex ">
        <div className="containerCenter p-4 sm:p-8 md:p-12 lg:p-20 xl:p-48 flex flex-col gap-8 sm:gap-16 md:gap-32 lg:gap-44 xl:gap-60">
          <div className="texts flex flex-col gap-16 justify-center">
            <h1 className="font-bold text-1xl">BIOGRAPHY</h1>
            <p className="text-lg">
              Sint quo ut temporibus. Id velit sint suscipit fugiat. Aut aliquid
              repellendus vitae doloremque reiciendis eaque rerum molestiae
              vitae. Fugit rerum voluptates ea dolore. Non qui qui modi nostrum
              voluptatem exercitationem et voluptatem exercitationem et.
            </p>
            <span className="italic">
              Tempora reiciendis et tempora qui qui asperiores cupiditate
            </span>
            <div className="self-end">
              <Image src={"/svg.png"} alt="" width={40} height={40} />
            </div>
          </div>
          <div
            className="skills flex flex-col gap-8 justify-center"
            ref={skillsRef}
          >
            <motion.h1
              initial={{ x: "2000px" }}
              animate={isSkillsRefInView ? { x: 0 } : {}}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="font-bold text-1xl"
            >
              SKILLS
            </motion.h1>
            <motion.div
              initial={{ x: "-2000px" }}
              transition={{ duration: 1, ease: "easeInOut" }}
              animate={isSkillsRefInView ? { x: 0 } : {}}
              className="flex gap-4 flex-wrap"
            >
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                JavaScript
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                TypeScript
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                React.js
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                Next.js
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                SCSS
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                Tailwind CSS
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                MongoDB
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                PostgroSQL
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                Node.js
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                Express.js
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                GraphQL
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                Apollo
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                Redux
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                Framer Motion
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                Three.js
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                WebGL
              </div>
              <div className="rounded p-2 text-sm cursor-pointer bg-black text-white  hover:bg-white hover:text-black">
                WebPack
              </div>
            </motion.div>
          </div>
          <div
            className="experssop flex flex-col gap-8 justify-center my-32"
            ref={experienceRef}
          >
            <motion.h1
              initial={{ x: "2000px" }}
              animate={isEexperienceInView ? { x: "0" } : {}}
              transition={{ duration: 1 }}
              className="font-bold text-1xl"
            >
              EXPERIENCE
            </motion.h1>
            <motion.div
              initial={{ x: "-2000px" }}
              animate={isEexperienceInView ? { x: "0" } : {}}
              transition={{ duration: 1 }}
              className="list"
            >
              <div className="listItem flex justify-between h-24">
                <div className="Left w-1/3 ">
                  <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">
                    Carlton Shanahan
                  </div>
                  <div className="py-2 text-sm italic">
                    National Branding Planner
                  </div>
                  <div className="py-2 text-red-400 text-sm font-semibold">
                    Sat Jan 06 2024 18:55:57 GMT+0300 (Arabian Standard Time)
                  </div>
                  <div className="p-1 rounded bg-white text-sm font-semibold w-fit">
                    Apple
                  </div>
                </div>
                <div className="Center w-1/6">
                  <div className="w-1 h-full bg-gray-600 rounded relative">
                    <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-300 bg-white -left-2 "></div>
                  </div>
                </div>
                <div className="Right w-1/3"></div>
              </div>
              <div className="listItem flex justify-between h-48">
                <div className="Left w-1/3 "></div>
                <div className="Center w-1/6">
                  <div className="w-1 h-full bg-gray-600 rounded relative">
                    <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-300 bg-white -left-2 "></div>
                  </div>
                </div>
                <div className="Right w-1/3">
                  <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">
                    Carlton Shanahan
                  </div>
                  <div className="py-2 text-sm italic">
                    National Branding Planner
                  </div>
                  <div className="py-2 text-red-400 text-sm font-semibold">
                    Sat Jan 06 2024 18:55:57 GMT+0300 (Arabian Standard Time)
                  </div>
                  <div className="p-1 rounded bg-white text-sm font-semibold w-fit">
                    Apple
                  </div>
                </div>
              </div>
              <div className="listItem flex justify-between h-36 mb-20">
                <div className="Left w-1/3 ">
                  <div className="bg-white p-3 font-semibold rounded-b-lg rounded-s-lg">
                    Carlton Shanahan
                  </div>
                  <div className="py-2 text-sm italic">
                    National Branding Planner
                  </div>
                  <div className="py-2 text-red-400 text-sm font-semibold">
                    Sat Jan 06 2024 18:55:57 GMT+0300 (Arabian Standard Time)
                  </div>
                  <div className="p-1 rounded bg-white text-sm font-semibold w-fit">
                    Apple
                  </div>
                </div>
                <div className="Center w-1/6">
                  <div className="w-1 h-full bg-gray-600 rounded relative">
                    <div className="absolute w-5 h-5 rounded-full ring-4 ring-red-300 bg-white -left-2"></div>
                  </div>
                </div>
                <div className="Right w-1/3"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
