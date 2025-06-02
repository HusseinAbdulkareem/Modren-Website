"use client";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./Navbar";
import { usePathname } from "next/navigation";

const TransitionProvider = ({ children }) => {
  const pathName = usePathname();
  return (
    <AnimatePresence mode="wait">
      <div
        className="w-full h-screen bg-gradient-to-b from-blue-100 to-red-100"
        key={pathName}
      >
        <motion.div
          className="h-screen w-screen fixed bg-black rounded-b-[80px] z-40"
          animate={{ height: "0vh" }}
          exit={{ height: "140vh" }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        />
        <motion.div
          className="h-screen w-screen fixed bg-black rounded-t-[80px] bottom-0 z-50"
          initial={{ height: "140vh" }}
          animate={{ height: "0vh" }}
          transition={{ delay: 0.8 }}
        />
        <motion.div
          className="fixed m-auto inset-0 text-white text-8xl cursor-defaul z-50 w-fit h-fit"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {pathName.substring(1)}
        </motion.div>
        <div className="h-24">
          <Navbar />
        </div>
        <div className="h-[calc(100vh-6rem)]">{children}</div>
      </div>
    </AnimatePresence>
  );
};

export default TransitionProvider;
